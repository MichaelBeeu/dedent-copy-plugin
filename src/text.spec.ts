import { dedent } from "text";

describe('text utilities', () => {
    test('will dedent tabs', () => {
        const result = dedent("\t\tfoo\n\tbar");

        expect(result).toBe("\tfoo\nbar");
    });
    
    test('will dedent spaces', () => {
        const result = dedent("        foo\n    bar");

        expect(result).toBe("    foo\nbar");
    });
    
    test('will maintain empty lines', () => {
        const result = dedent("foo\n\nbar");

        expect(result).toBe("foo\n\nbar");
    });
    
    test('will remove extraneous spaces', () => {
        const result = dedent("foo\n    \nbar");

        expect(result).toBe("foo\n\nbar");
    });
    
    test('will maintain bullets', () => {
        const result = dedent("\t\t- asdf\n\t\t- kjalsfd\n\t\t- lkjasdf\n\t- kajlsdf");

        expect(result).toBe("\t- asdf\n\t- kjalsfd\n\t- lkjasdf\n- kajlsdf");
    });
});