import assert from 'node:assert/strict';
import test from 'node:test';
import stylelint from 'stylelint';

for (const [file, rule] of [
    ['invalid.css', 'color-named'],
    ['invalid.scss', 'scss/dollar-variable-colon-space-after'],
]) {
    test(`reports ${rule} in ${file}`, async () => {
        const { errored, results } = await stylelint.lint({
            configFile: './index.js',
            files: [`test/fixtures/${file}`],
        });

        assert.equal(errored, true);
        assert.deepEqual(results[0].warnings.map((warning) => warning.rule), [rule]);
    });
}
