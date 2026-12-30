import {test} from 'supertape';
import {maybeOnce} from './maybe-once.js';

test('supertape: maybe-once', (t) => {
    const {onceDisabled} = globalThis;
    
    globalThis.onceDisabled = false;
    
    let i = 0;
    const fn = maybeOnce(() => ++i);
    
    fn();
    fn();
    
    const result = fn();
    
    globalThis.onceDisabled = onceDisabled;
    
    t.equal(result, 1);
    t.end();
});

test('supertape: maybe-once: once disabled', (t) => {
    const {onceDisabled} = globalThis;
    let i = 0;
    const fn = maybeOnce(() => ++i);
    
    globalThis.onceDisabled = true;
    
    fn();
    fn();
    
    const result = fn();
    
    globalThis.onceDisabled = onceDisabled;
    
    t.equal(result, 3);
    t.end();
});
