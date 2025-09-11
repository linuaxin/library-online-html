// 身份证号验证
const validateIdCard = (id) => {
    return id.length === 18;
};

// 表单验证
const initFormValidation = () => {
    const form = getElement('#register-form');
    const idInput = getElement('#reg-id');
    const passwordInput = getElement('#reg-password');
    const confirmInput = getElement('#reg-confirm');

    // 身份证号验证
    idInput.addEventListener('blur', () => {
        if (idInput.value && !validateIdCard(idInput.value)) {
            alert('请输入有效的18位身份证号');
        }
    });

    // 密码验证
    passwordInput.addEventListener('blur', () => {
        if (passwordInput.value && !formValidate.password(passwordInput.value)) {
            alert('密码长度不能少于6位');
        }
    });

    // 确认密码验证
    confirmInput.addEventListener('blur', () => {
        if (confirmInput.value && confirmInput.value !== passwordInput.value) {
            alert('两次输入的密码不一致');
        }
    });

    // 表单提交
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = getElement('#reg-name').value;
        const id = idInput.value;
        const phone = getElement('#reg-phone').value;
        const username = getElement('#reg-username').value;
        const password = passwordInput.value;
        const confirm = confirmInput.value;

        // 验证逻辑
        if (!name) {
            alert('请输入姓名');
            return;
        }

        if (!id || !validateIdCard(id)) {
            alert('请输入有效的18位身份证号');
            return;
        }

        if (!phone || !formValidate.phone(phone)) {
            alert('请输入有效的手机号');
            return;
        }

        if (!username) {
            alert('请设置用户名');
            return;
        }

        if (!password || !formValidate.password(password)) {
            alert('请设置不少于6位的密码');
            return;
        }

        if (password !== confirm) {
            alert('两次输入的密码不一致');
            return;
        }

        // 模拟注册成功
        alert('注册成功！请登录使用图书馆服务');
        window.location.href = 'login.html';
    });
};

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', () => {
    initFormValidation();
});
