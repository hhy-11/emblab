/* EmbLab 计算工具箱 */
(function () {
    function $(id) { return document.getElementById(id); }
    function val(id, def) {
        var el = $(id);
        if (!el) return def;
        var v = parseFloat(el.value);
        return isFinite(v) ? v : def;
    }
    function num(x, d) {
        if (!isFinite(x)) return '—';
        var r = Number(x.toPrecision(d || 6));
        return String(r);
    }
    function cls(x, limit) {
        return Math.abs(x) > limit ? 'warn' : 'ok';
    }
    var E24 = [10, 11, 12, 13, 15, 16, 18, 20, 22, 24, 27, 30, 33, 36, 39, 43, 47, 51, 56, 62, 68, 75, 82, 91];

    function e24Candidates() {
        var out = [];
        for (var d = 0; d < 6; d++) {
            for (var i = 0; i < E24.length; i++) out.push(E24[i] * Math.pow(10, d));
        }
        return out;
    }

    /* ---------- 1. 定时器 / PWM ---------- */
    function renderTimer() {
        var clk = val('tmClk', 72) * 1e6;
        var f = val('tmFreq', 1000);
        var bits = Math.round(Math.min(16, Math.max(1, val('tmBits', 10))));
        var duty = Math.min(100, Math.max(0, val('tmDuty', 50)));
        var out = $('tmOut');
        if (!(clk > 0) || !(f > 0)) { out.textContent = '请输入大于 0 的时钟与频率'; return; }

        var arr = Math.pow(2, bits) - 1;
        var pscReal = clk / (f * (arr + 1)) - 1;
        if (pscReal < 0) {
            out.innerHTML = '目标频率太高：在 ' + bits + ' 位分辨率下，最低 PSC 为 0 时最高只能输出 <b>' +
                num(clk / (arr + 1), 6) + ' Hz</b>。<br>要么降低频率，要么降低分辨率（比如改成 8 位）。';
            return;
        }
        var psc = Math.min(65535, Math.round(pscReal));
        var actual = clk / ((psc + 1) * (arr + 1));
        var err = (actual - f) / f * 100;
        var ccr = Math.round((arr + 1) * duty / 100);
        var realDuty = ccr / (arr + 1) * 100;

        out.innerHTML =
            '<b>PSC</b> = ' + psc + '　<b>ARR</b> = ' + arr + '　(分辨率 ' + bits + ' 位，' + (arr + 1) + ' 级)\n' +
            '<b>实际频率</b> = ' + num(actual, 8) + ' Hz\n' +
            '<b>频率误差</b> = <span class="' + cls(err, 2) + '">' + (err >= 0 ? '+' : '') + num(err, 3) + '%</span>\n' +
            '<b>CCR</b> = ' + ccr + '　→　实际占空比 ' + num(realDuty, 3) + '%\n' +
            '<b>CubeMX 填法</b>：Prescaler = ' + psc + '，Counter Period = ' + arr + '，Pulse = ' + ccr;

        if (pscReal > 65535) {
            out.innerHTML += '\n<span class="warn">注意：所需 PSC 超过 16 位上限 65535，请降低时钟或提高目标频率。</span>';
        }

        // 误差偏大时，找一组更优的「分辨率 + PSC」组合：
        // 优先在误差 ≤1% 的候选里选分辨率最高的；都超标时选误差最小的
        var cands2 = [];
        for (var b = 1; b <= 16; b++) {
            var a2 = Math.pow(2, b) - 1;
            var p2r = clk / (f * (a2 + 1)) - 1;
            if (p2r < 0 || p2r > 65535) continue;
            var p2 = Math.round(p2r);
            var act2 = clk / ((p2 + 1) * (a2 + 1));
            var e2 = (act2 - f) / f * 100;
            cands2.push({ bits: b, psc: p2, arr: a2, act: act2, err: e2 });
        }
        var good = cands2.filter(function (c) { return Math.abs(c.err) <= 1; });
        var best = null;
        if (good.length) {
            best = good.reduce(function (m, c) { return c.bits > m.bits ? c : m; });
        } else if (cands2.length) {
            best = cands2.reduce(function (m, c) { return Math.abs(c.err) < Math.abs(m.err) ? c : m; });
        }
        if (best && (Math.abs(err) > 1 || best.bits > bits + 1)) {
            out.innerHTML += '\n<span class="warn">当前组合误差偏大或分辨率浪费。</span> 建议改用 <b>' + best.bits + ' 位分辨率</b>：' +
                'PSC = ' + best.psc + '，ARR = ' + best.arr +
                '，实际 ' + num(best.act, 8) + ' Hz（误差 ' + (best.err >= 0 ? '+' : '') + num(best.err, 3) + '%）';
        }
    }

    /* ---------- 2. 波特率 ---------- */
    function renderBaud() {
        var pclk = val('bdClk', 72) * 1e6;
        var baud = val('bdBaud', 115200);
        var out = $('bdOut');
        if (!(pclk > 0) || !(baud > 0)) { out.textContent = '请输入大于 0 的时钟与波特率'; return; }

        var div = pclk / (16 * baud);
        var mant = Math.floor(div);
        var frac = Math.round((div - mant) * 16);
        if (frac === 16) { frac = 0; mant += 1; }
        var brr = (mant << 4) | frac;
        var actual = pclk / (16 * (mant + frac / 16));
        var err = (actual - baud) / baud * 100;

        out.innerHTML =
            '<b>USARTDIV</b> = ' + num(div, 8) + '\n' +
            '<b>Mantissa</b> = ' + mant + '　<b>Fraction</b> = ' + frac + '\n' +
            '<b>BRR</b> = 0x' + brr.toString(16).toUpperCase() + '（十进制 ' + brr + '）\n' +
            '<b>实际波特率</b> = ' + num(actual, 8) + '\n' +
            '<b>误差</b> = <span class="' + cls(err, 2) + '">' + (err >= 0 ? '+' : '') + num(err, 3) + '%</span>\n' +
            (Math.abs(err) > 2 ? '<span class="warn">误差超过 2%，长时间接收可能出错；建议换用外部晶振或调整 PCLK。</span>' : '<span class="ok">误差在安全范围内。</span>');
        if (mant > 0xFFF) {
            out.innerHTML += '\n<span class="warn">Mantissa 超出 12 位上限，波特率过低，需增大 PCLK 或降低过采样。</span>';
        }
    }

    /* ---------- 3. ADC ---------- */
    function renderAdc() {
        var vref = val('adcRef', 3.3);
        var bits = Math.round(Math.min(24, Math.max(8, val('adcBits', 12))));
        var max = Math.pow(2, bits) - 1;
        var raw = Math.min(max, Math.max(0, val('adcRaw', 2048)));
        var v = raw * vref / (max + 1);
        var lsbMv = vref / (max + 1) * 1000;
        var pct = raw / (max + 1) * 100;
        $('adcOut').innerHTML =
            '<b>电压</b> = ' + num(v, 6) + ' V\n' +
            '<b>满量程</b> = ' + num(vref, 4) + ' V　<b>量化级数</b> = ' + (max + 1) + '\n' +
            '<b>1 LSB</b> = ' + num(lsbMv, 4) + ' mV\n' +
            '<b>占满量程</b> = ' + num(pct, 4) + '%\n' +
            '反算：若测得 ' + num(v, 4) + ' V，raw ≈ ' + Math.round(v / vref * (max + 1));
    }

    /* ---------- 4. LED 限流 ---------- */
    function renderLed() {
        var vs = val('ledVs', 3.3);
        var vf = val('ledVf', 2.0);
        var i = val('ledI', 10) / 1000;
        var out = $('ledOut');
        if (vs <= vf) { out.innerHTML = '<span class="warn">电源电压必须高于 LED 正向压降 Vf，否则点不亮。</span>'; return; }
        if (!(i > 0)) { out.textContent = '电流需大于 0'; return; }

        var r = (vs - vf) / i;
        var cands = e24Candidates();
        var pick = cands[0];
        var best = Infinity;
        for (var k = 0; k < cands.length; k++) {
            var diff = Math.abs(cands[k] - r);
            // 优先选略大一点点的电阻（电流偏安全）
            var score = cands[k] >= r ? diff : diff * 1.6;
            if (score < best) { best = score; pick = cands[k]; }
        }
        var realI = (vs - vf) / pick * 1000;
        var p = (vs - vf) * (vs - vf) / pick * 1000;
        $('ledOut').innerHTML =
            '<b>理论电阻</b> = ' + num(r, 6) + ' Ω\n' +
            '<b>推荐 E24 取值</b> = ' + pick + ' Ω\n' +
            '<b>实际电流</b> = ' + num(realI, 4) + ' mA\n' +
            '<b>电阻功耗</b> = ' + num(p, 3) + ' mW（选 1/8W 或 1/4W 足够）' +
            (realI > 20 ? '\n<span class="warn">超过 MCU 单个 IO 的 20mA 上限，请加大电阻或加三极管/MOS 驱动。</span>' : '');
    }

    /* ---------- 5. 分压 ---------- */
    function renderDiv() {
        var vin = val('dvVin', 12);
        var r1 = val('dvR1', 10);
        var r2 = val('dvR2', 3.3);
        var out = $('dvOut');
        if (r1 + r2 <= 0) { out.textContent = '电阻之和需大于 0'; return; }
        var vout = vin * r2 / (r1 + r2);
        var iUa = vin / ((r1 + r2) * 1000) * 1e6;
        var pMw = vin * vin / ((r1 + r2) * 1000) * 1000;
        out.innerHTML =
            '<b>输出电压</b> = ' + num(vout, 6) + ' V\n' +
            '<b>分压比</b> = ' + num(r2 / (r1 + r2) * 100, 4) + '%\n' +
            '<b>静态电流</b> = ' + num(iUa, 4) + ' µA\n' +
            '<b>总功耗</b> = ' + num(pMw, 4) + ' mW\n' +
            (vout > 3.3 ? '<span class="warn">输出超过 3.3V，不能直接接 STM32 的 ADC 引脚，会损坏芯片。</span>' : '<span class="ok">电压在 ADC 量程内，可以直接测量。</span>') +
            '\n反算：想要 3.0V 输出，R2 应约为 ' + num(3.0 * r1 / (vin - 3.0), 4) + ' kΩ（R1 不变时）';
    }

    /* ---------- 6. I2C 上拉 ---------- */
    function renderI2c() {
        var vcc = val('i2cVcc', 3.3);
        var c = val('i2cC', 100);
        var tr = val('i2cTr', 300);
        var out = $('i2cOut');
        if (!(c > 0) || !(tr > 0)) { out.textContent = '电容与上升时间需大于 0'; return; }
        var rMax = (tr * 1e-9) / (0.8473 * c * 1e-12) / 1000;
        var rMin = (vcc - 0.4) / 0.003 / 1000;
        var ok = rMin < rMax;
        out.innerHTML =
            '<b>Rp(max)</b> ≈ ' + num(rMax, 4) + ' kΩ（上升时间约束）\n' +
            '<b>Rp(min)</b> ≈ ' + num(rMin, 4) + ' kΩ（灌电流约束）\n' +
            (ok
                ? '<b>可用区间</b> = ' + num(rMin, 3) + ' ~ ' + num(rMax, 3) + ' kΩ，常用取值 <b>4.7kΩ</b> 或 <b>2.2kΩ</b>\n'
                : '<span class="warn">区间为空：总线电容太大或上升时间要求太严，需要减少挂载设备或降低速率。</span>\n') +
            '按 ' + vcc + 'V 系统、' + c + 'pF 总线电容估算，建议先试 4.7kΩ，通信不稳再并到 2.2kΩ。';
    }

    /* ---------- 7. 进制换算 ---------- */
    function renderBase() {
        var raw = ($('bsVal').value || '').trim();
        var bits = Math.round(Math.min(64, Math.max(8, val('bsBits', 32))));
        var out = $('bsOut');
        if (!raw) { out.textContent = '请输入数值'; return; }
        var n;
        if (/^0x/i.test(raw)) n = parseInt(raw.slice(2), 16);
        else if (/^0b/i.test(raw)) n = parseInt(raw.slice(2), 2);
        else n = parseInt(raw, 10);
        if (!isFinite(n)) { out.innerHTML = '<span class="warn">无法解析这个数值，支持 0x… / 0b… / 十进制</span>'; return; }

        var hex = n.toString(16).toUpperCase();
        var bin = n.toString(2);
        while (bin.length < bits) bin = '0' + bin;
        var groups = bin.match(/.{1,4}/g) || [];
        var setBits = [];
        for (var b = 0; b < bits; b++) {
            if ((n >>> b) & 1) setBits.push(b);
        }
        out.innerHTML =
            '<b>十进制</b> = ' + n + '\n' +
            '<b>十六进制</b> = 0x' + hex + '\n' +
            '<b>二进制</b> = 0b' + groups.join(' ') + '\n' +
            '<b>置 1 的位</b> = ' + (setBits.length ? setBits.join(', ') : '无') + '\n' +
            '<b>C 宏写法</b> = 0x' + hex + 'UL';
    }

    function bind(ids, fn) {
        ids.forEach(function (id) {
            var el = $(id);
            if (el) el.addEventListener('input', fn);
        });
    }

    function init() {
        if (!$('tmOut')) return;
        bind(['tmClk', 'tmFreq', 'tmBits', 'tmDuty'], renderTimer);
        bind(['bdClk', 'bdBaud'], renderBaud);
        bind(['adcRef', 'adcBits', 'adcRaw'], renderAdc);
        bind(['ledVs', 'ledVf', 'ledI'], renderLed);
        bind(['dvVin', 'dvR1', 'dvR2'], renderDiv);
        bind(['i2cVcc', 'i2cC', 'i2cTr'], renderI2c);
        bind(['bsVal', 'bsBits'], renderBase);
        renderTimer(); renderBaud(); renderAdc(); renderLed(); renderDiv(); renderI2c(); renderBase();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
