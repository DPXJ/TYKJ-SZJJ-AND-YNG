// 联系方式通过配置或接口获取，避免硬编码
const OFFICIAL_CONTACT = {
    phone: '', // 从数据库或配置接口获取
    email: 'support@example.com' // 占位，建议改为接口返回
};

document.addEventListener('DOMContentLoaded', () => {
    // 模拟请求联系方式
    setTimeout(() => {
        // 仅演示：不硬编码真实号码
        document.getElementById('officialPhone').textContent = '请通过客服获取';
        document.getElementById('officialEmail').textContent = OFFICIAL_CONTACT.email;
    }, 300);
});

function submitLead(e) {
    e.preventDefault();
    const name = document.getElementById('leadName').value.trim();
    const phone = document.getElementById('leadPhone').value.trim();
    const org = document.getElementById('leadOrg').value.trim();
    const checks = Array.from(document.querySelectorAll('.checkboxes input:checked')).map(i => i.value);

    if (!/^\+?\d[\d\s-]{5,}$/.test(phone)) {
        alert('请填写有效的联系电话');
        return false;
    }

    const payload = { name, phone, org, interests: checks, source: 'well-marketing' };

    console.log('lead_submit', payload);
    alert('提交成功，我们会尽快联系您！');

    // TODO: 接入后端接口，例如 POST /api/marketing/lead
    return false;
}


