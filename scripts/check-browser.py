"""Smoke-test the built portfolio through a local WebDriver session."""
import json
import time
from urllib.request import Request, urlopen

DRIVER = 'http://127.0.0.1:9536'
SITE = 'http://127.0.0.1:4182'


def request(path, data=None, method=None):
    body = json.dumps(data).encode() if data is not None else None
    req = Request(DRIVER + path, body, {'Content-Type': 'application/json'}, method=method)
    with urlopen(req, timeout=30) as response:
        return json.load(response)['value']


session = request('/session', {'capabilities': {'alwaysMatch': {
    'browserName': 'chrome', 'goog:chromeOptions': {'args': [
        '--headless=new', '--no-sandbox', '--disable-dev-shm-usage']},
    'goog:loggingPrefs': {'browser': 'ALL'},
}}})['sessionId']
base = '/session/' + session


def js(code):
    return request(base + '/execute/sync', {'script': code, 'args': []})


def wait(expression):
    for _ in range(120):
        if js('return ' + expression):
            return
        time.sleep(.05)
    raise AssertionError(expression)


def visit(path):
    request(base + '/url', {'url': SITE + path})
    wait("document.querySelector('astro-island:not([ssr])') !== null")


def click(selector):
    js(f'document.querySelector({json.dumps(selector)}).click()')


try:
    visit('/')
    for width in [1440, 390, 320]:
        request(base + '/goog/cdp/execute', {'cmd': 'Emulation.setDeviceMetricsOverride',
                'params': {'width': width, 'height': 850, 'deviceScaleFactor': 1, 'mobile': False}})
        for lang in ['en', 'cz']:
            for theme in ['dark', 'light']:
                js(f"localStorage.setItem('lang','{lang}');localStorage.setItem('portfolio-theme','{theme}')")
                for page in ['index', 'works', 'about', 'pricing', 'contact']:
                    visit('/' + page + '.html')
                    wait(f"document.documentElement.lang === '{'cs' if lang == 'cz' else 'en'}' && document.documentElement.dataset.theme === '{theme}'")
                    assert js('return document.documentElement.scrollWidth <= innerWidth'), (width, page)
                    assert js("return document.querySelectorAll('main h1').length === 1")
        print('Passed language/theme layout matrix at', width, flush=True)

    visit('/index.html')
    click('.home a')
    wait("location.hash === '#mylang' && !!document.querySelector('#mylang')")
    request(base + '/back', {})
    wait("!!document.querySelector('.home')")
    request(base + '/forward', {})
    wait("!!document.querySelector('#mylang')")
    click('.menu-trigger')
    wait("!!document.querySelector('[role=dialog]')")
    request(base + '/actions', {'actions': [{'type': 'key', 'id': 'keyboard', 'actions': [
        {'type': 'keyDown', 'value': '\ue00c'}, {'type': 'keyUp', 'value': '\ue00c'}]}]})
    wait("document.activeElement.matches('.menu-trigger')")
    click('.menu-trigger')
    click('.menu-panel .settings button')
    wait("document.documentElement.lang === 'en'")
    click('.menu-panel .settings button:nth-child(2)')
    click('.menu-panel a[href*=contact]')
    wait("!!document.querySelector('.contact') && document.documentElement.lang === 'en' && document.documentElement.dataset.theme === 'dark'")
    visit('/contact/')
    wait("!!document.querySelector('.contact')")
    js("document.querySelector('.contact-links a').focus()")
    wait("document.querySelector('[role=tooltip]')?.textContent === 'misamichal.k@gmail.com'")
    for page, target in [('works','chess'), ('works','komplex'),
                         ('works','iron-duel'), ('about','linux'), ('about','fpv'), ('about','outside-code')]:
        visit('/' + page + '.html#' + target)
        assert js('return !!document.querySelector(location.hash)')
    visit('/works.html')
    assert js("return !document.querySelector('#fbmanager')")
    for project in ['chess', 'komplex', 'iron-duel']:
        row = '#' + project
        coords = js(f"const s=document.querySelector('{row} summary');s.scrollIntoView({{block:'center'}});const r=s.getBoundingClientRect();return [r.x+10,r.y+10]")
        request(base + '/goog/cdp/execute', {'cmd': 'Input.dispatchMouseEvent', 'params': {
            'type': 'mouseMoved', 'x': coords[0], 'y': coords[1]}})
        wait(f"document.querySelector('{row}').open && document.querySelector('{row} img').naturalWidth > 0")
        assert js(f"return document.querySelector('{row} .project-preview p').innerText.length > 65")
        request(base + '/goog/cdp/execute', {'cmd': 'Input.dispatchMouseEvent', 'params': {
            'type': 'mouseMoved', 'x': 1, 'y': 1}})
        wait(f"!document.querySelector('{row}').open")
    js("document.querySelector('#chess summary').focus()")
    request(base + '/actions', {'actions': [{'type': 'key', 'id': 'keyboard', 'actions': [
        {'type': 'keyDown', 'value': '\ue007'}, {'type': 'keyUp', 'value': '\ue007'}]}]})
    wait("document.querySelector('#chess').open")
    assert js("return document.documentElement.scrollWidth <= innerWidth")
    errors = [log for log in request(base + '/log', {'type': 'browser'}) if log['level'] == 'SEVERE']
    assert not errors, errors
    print('Passed navigation, history, preference controls, tooltip, anchors and console checks.')
finally:
    request(base, method='DELETE')
