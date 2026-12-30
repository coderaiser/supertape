const METHODS = [
    'debug',
    'error',
    'info',
    'log',
    'warn',
];

const CLEAR_LINE = '\r\u001b[2K';
const WRAP_ON = '\u001b[?7h';
const WRAP_OFF = '\u001b[?7l';

export const keepBarLast = ({bar, stream, target = console}) => {
    const originals = new Map();
    
    for (const name of METHODS) {
        const original = target[name];
        originals.set(name, original);
        
        target[name] = (...args) => {
            if (!bar.isActive)
                return original.apply(target, args);
            
            stream.write(`${CLEAR_LINE}${WRAP_ON}`);
            original.apply(target, args);
            bar.terminal.cursorSave();
            stream.write(WRAP_OFF);
            bar.render(true);
        };
    }
    
    return () => {
        for (const [name, original] of originals) {
            target[name] = original;
        }
    };
};
