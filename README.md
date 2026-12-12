# Amer Karim - Simple Machines

The mechanics of machines as a working page: the advantage a lever, a pulley system or a ramp gives, what
that advantage costs in distance, the efficiency of the machine, the effort a load needs, and the work that
goes in against the work that comes out.

Every number on the page comes from `lib.js`, the same file the test suite runs.

- Live page: https://amerkarim2.github.io/Amer-Karim-Simple-Machines/
- Source: https://github.com/amerkarim2/Amer-Karim-Simple-Machines

## What it does

- **The lever**: the mechanical advantage as the effort arm over the load arm, and the same number as the
  velocity ratio, because an ideal lever trades distance for force one for one.
- **The ramp**: the velocity ratio as the length of the slope over the height gained, with a height longer
  than the slope refused because no such ramp exists.
- **The pulley system**: the velocity ratio as the number of rope sections holding the load, which has to be
  a whole number.
- **The efficiency**: the advantage actually obtained over the advantage promised, as a fraction, as a
  percentage and as the advantage lost, with an advantage larger than the velocity ratio refused since that
  would be a machine making energy.
- **The effort**: the load over the advantage times the efficiency, which is the number a question asks for
  once the machine is no longer ideal.
- **The work**: the effort times its distance against the load times its distance, with work out larger than
  work in refused.
- Refusals: a zero arm, length, height, number of rope sections, load or distance, a fractional rope count, a
  negative or oversized advantage, and an efficiency outside zero to one.

## Run the tests

```bash
npm test
```

Eight groups cover the lever, the ramp, the pulley, the efficiency, the effort, the work, what is refused,
and the file defining the global the page calls.

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`. One test loads the file in a bare context with no module, because Node takes the
`module.exports` path and would otherwise hide a broken browser global.

## Files

- `lib.js` - the machines, the efficiency, the effort and the work, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/machines.test.mjs` - the suite.

## License

MIT, Amer Karim.