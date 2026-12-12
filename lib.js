// Amer Karim Simple Machines - the advantage a lever, a pulley or a ramp gives, and what it costs in distance (no DOM)
(function (root) {
  'use strict';

  function num(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error(name + ' لازم يكون رقم');
    return n;
  }

  function positive(v, name) {
    var n = num(v, name);
    if (n <= 0) throw new Error(name + ' لازم يكون أكبر من صفر');
    return n;
  }

  // A lever: the advantage is the effort arm over the load arm.
  function lever(effortArm, loadArm) {
    var a = positive(effortArm, 'ذراع القوة');
    var b = positive(loadArm, 'ذراع الحمل');
    return { mechanicalAdvantage: a / b, velocityRatio: a / b, effortArm: a, loadArm: b };
  }

  // A ramp: the distance along the slope over the height gained.
  function incline(length, height) {
    var l = positive(length, 'طول المستوى المائل');
    var h = positive(height, 'الارتفاع');
    if (h > l) throw new Error('الارتفاع مش ممكن يكون أكبر من طول المستوى');
    return { velocityRatio: l / h, length: l, height: h };
  }

  // A pulley system: the velocity ratio is the number of rope sections holding the load.
  function pulley(ropes) {
    var n = positive(ropes, 'عدد أجزاء الحبل');
    if (Math.floor(n) !== n) throw new Error('عدد أجزاء الحبل لازم يكون رقم صحيح');
    return { velocityRatio: n, ropes: n };
  }

  // The advantage you actually got, over the advantage the machine promised.
  function efficiency(mechanicalAdvantage, velocityRatio) {
    var ma = num(mechanicalAdvantage, 'الفائدة الميكانيكية');
    var vr = positive(velocityRatio, 'نسبة السرعات');
    if (ma < 0) throw new Error('الفائدة الميكانيكية مش ممكن تكون سالبة');
    if (ma > vr) throw new Error('الفائدة الميكانيكية مش ممكن تكون أكبر من نسبة السرعات');
    return { fraction: ma / vr, percent: ma / vr * 100, lost: vr - ma };
  }

  // The effort needed to lift a load with a machine of this advantage and efficiency.
  function effortFor(load, mechanicalAdvantage, fractionEfficiency) {
    var l = positive(load, 'الحمل');
    var ma = positive(mechanicalAdvantage, 'الفائدة الميكانيكية');
    var eff = num(fractionEfficiency, 'الكفاءة');
    if (eff <= 0 || eff > 1) throw new Error('الكفاءة لازم تكون بين صفر وواحد');
    return l / (ma * eff);
  }

  // The work put in and the work got out, which is where the efficiency comes from in a real machine.
  function work(effort, effortDistance, load, loadDistance) {
    var input = positive(effort, 'القوة') * positive(effortDistance, 'مسافة القوة');
    var output = positive(load, 'الحمل') * positive(loadDistance, 'مسافة الحمل');
    if (output > input) throw new Error('الشغل الخارج مش ممكن يكون أكبر من الداخل');
    return { input: input, output: output, fraction: output / input, percent: output / input * 100 };
  }

  var api = {
    lever: lever,
    incline: incline,
    pulley: pulley,
    efficiency: efficiency,
    effortFor: effortFor,
    work: work
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.SimpleMachines = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);