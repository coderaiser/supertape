import {test, stub} from 'supertape';
import {keepBarLast} from './keep-bar-last.js';

test('supertape: format: progress bar: keepBarLast: order', (t) => {
    const output = [];
    const push = (a) => output.push(a);
    
    const bar = {
        isActive: true,
        render: () => push('bar'),
        terminal: {
            cursorSave: () => push('save'),
        },
    };
    
    const target = {
        error: push,
    };
    
    keepBarLast({
        bar,
        target,
        stream: {
            write: push,
        },
    });
    
    target.error('hello');
    
    const expected = [
        '\r\u001b[2K\u001b[?7h',
        'hello',
        'save',
        '\u001b[?7l',
        'bar',
    ];
    
    t.deepEqual(output, expected);
    t.end();
});

test('supertape: format: progress bar: keepBarLast: not active', (t) => {
    const write = stub();
    const error = stub();
    
    const target = {
        error,
    };
    
    keepBarLast({
        target,
        bar: {
            isActive: false,
        },
        stream: {
            write,
        },
    });
    
    target.error('hello');
    
    t.notCalled(write);
    t.end();
});

test('supertape: format: progress bar: keepBarLast: restore', (t) => {
    const error = stub();
    const target = {
        error,
    };
    
    const restore = keepBarLast({
        target,
        bar: {},
        stream: {},
    });
    
    restore();
    
    t.equal(target.error, error);
    t.end();
});
