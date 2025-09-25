// 示例公共数据（可替换为 /api/well/public/overview）
const PUBLIC_OVERVIEW = {
    totalWells: 208480,
    provinces: 3,
    countyProjects: 15,
    totalRepairs: 13450,
    healthRate: 0.985,
    todayFaultReports: 125,
};

// 示例授权区域与统计（可替换为 /api/well/regions 与 /api/well/stats）
const REGIONS = [
    { id: 'shangqiu', name: '商丘市', children: [
        { id: 'zhecheng', name: '柘城县' },
        { id: 'ningling', name: '宁陵县' },
    ]},
];

const REGION_STATS = {
    shangqiu: { wellTotal: 20848, wellNormal: 16774, wellFault: 4074, ticketsThisMonth: 20, ticketsToday: 1, repairsAccumulated: 2035, todoInspectToday: 0, todoRepairToday: 1, doneRepairToday: 0 },
    zhecheng: { wellTotal: 10424, wellNormal: 8350, wellFault: 2074, ticketsThisMonth: 9, ticketsToday: 1, repairsAccumulated: 1100, todoInspectToday: 0, todoRepairToday: 1, doneRepairToday: 0 },
    ningling: { wellTotal: 10424, wellNormal: 8424, wellFault: 2000, ticketsThisMonth: 11, ticketsToday: 0, repairsAccumulated: 935, todoInspectToday: 0, todoRepairToday: 0, doneRepairToday: 0 },
};

let pendingJumpPath = '';
let isLoggedIn = false;

document.addEventListener('DOMContentLoaded', () => {
    renderPublicOverview();
});

function renderPublicOverview() {
    // 动态更新公开数据（可扩展为真实请求）
    document.getElementById('stat-totalWells').textContent = toDisplayNumber(PUBLIC_OVERVIEW.totalWells) + '+';
    document.getElementById('stat-provinces').textContent = PUBLIC_OVERVIEW.provinces;
    document.getElementById('stat-countyProjects').textContent = PUBLIC_OVERVIEW.countyProjects + '+';
    document.getElementById('stat-totalRepairs').textContent = toDisplayNumber(PUBLIC_OVERVIEW.totalRepairs) + '+';
    document.getElementById('stat-healthRate').textContent = (PUBLIC_OVERVIEW.healthRate * 100).toFixed(1) + '%';
    document.getElementById('stat-todayReports').textContent = PUBLIC_OVERVIEW.todayFaultReports;
}

function toDisplayNumber(n) {
    return n.toLocaleString('zh-CN');
}

// 模拟登录授权
function mockLogin() {
    isLoggedIn = true;
    document.getElementById('auth-locked').style.display = 'none';
    document.getElementById('auth-dashboard').style.display = '';
    const regionSelect = document.getElementById('regionSelect');
    regionSelect.innerHTML = '';
    for (const city of REGIONS) {
        const optCity = document.createElement('option');
        optCity.value = city.id;
        optCity.textContent = city.name;
        regionSelect.appendChild(optCity);
        for (const child of (city.children || [])) {
            const opt = document.createElement('option');
            opt.value = child.id;
            opt.textContent = `${city.name} > ${child.name}`;
            regionSelect.appendChild(opt);
        }
    }
    regionSelect.addEventListener('change', () => updateRegionStats(regionSelect.value));
    updateRegionStats(regionSelect.value || REGIONS[0].id);
}

function updateRegionStats(regionId) {
    const data = REGION_STATS[regionId] || REGION_STATS[REGIONS[0].id];
    const normalRate = data.wellTotal ? data.wellNormal / data.wellTotal : 0;
    drawDonut(normalRate);
    document.getElementById('donutCenter').textContent = (normalRate * 100).toFixed(2) + '%';
    document.getElementById('kv-total').textContent = toDisplayNumber(data.wellTotal);
    document.getElementById('kv-normal').textContent = toDisplayNumber(data.wellNormal);
    document.getElementById('kv-fault').textContent = toDisplayNumber(data.wellFault);
    document.getElementById('st-month').textContent = data.ticketsThisMonth;
    document.getElementById('st-today').textContent = data.ticketsToday;
    document.getElementById('st-acc').textContent = toDisplayNumber(data.repairsAccumulated);
    document.getElementById('task-inspect').textContent = data.todoInspectToday;
    document.getElementById('task-repair').textContent = data.todoRepairToday;
    document.getElementById('task-done').textContent = data.doneRepairToday;
}

function drawDonut(rate) {
    const deg = Math.round(rate * 360);
    const donut = document.getElementById('donutChart');
    donut.style.background = `conic-gradient(#0aa06e 0deg ${deg}deg, #e9ecef ${deg}deg 360deg)`;
}

// 跳转确认弹窗
function confirmJump(el) {
    const path = el.getAttribute('data-jump');
    pendingJumpPath = path;
    openDialog();
}

function openDialog() {
    document.getElementById('jumpDialog').classList.add('show');
}

function closeDialog() {
    document.getElementById('jumpDialog').classList.remove('show');
}

function proceedJump() {
    // 点击允许后仅关闭弹窗并打印埋点，不跳转
    closeDialog();
    try { console.log('allow_jump', { path: pendingJumpPath }); } catch(e) {}
}


