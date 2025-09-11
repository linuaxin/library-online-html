// DOM选择函数
const getElement = (selector) => {
    return document.querySelector(selector);
};

const getElements = (selector) => {
    return document.querySelectorAll(selector);
};

// 动态创建元素
const createElement = (tag, props = {}) => {
    const element = document.createElement(tag);
    Object.keys(props).forEach(key => {
        if (key === 'class') {
            element.className = props[key];
        } else if (key === 'text') {
            element.textContent = props[key];
        } else if (key === 'html') {
            element.innerHTML = props[key];
        } else {
            element.setAttribute(key, props[key]);
        }
    });
    return element;
};

// 事件委托
const delegateEvent = (parent, child, event, callback) => {
    getElement(parent).addEventListener(event, (e) => {
        if (e.target.matches(child)) {
            callback(e);
        }
    });
};

