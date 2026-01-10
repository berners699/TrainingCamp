// 收集css属性和语法
// 查标准的地方： mdn , w3.org, whatwg 
let idl_strings = [];

let sub_pages = new Set([...document.querySelectorAll(".toc a")].map((a) => {
    let url = new URL(a.href);
    return url.origin + url.pathname;
}).filter((href) => href.endsWith('.html')));

sub_pages.forEach((href) => {
    let iframe = document.createElement('iframe');
    iframe.src = href;
    iframe.id = href;
    document.body.appendChild(iframe);
    iframe.onload = () => {
        let sub_doc = document.getElementById(href).contentWindow.document;
        // idl_strings.push(
        //     ...[...sub_doc.querySelectorAll("code.idl")].map((e) => e.innerText)
        // )
        [...sub_doc.querySelectorAll("code.idl")].map(e => e.innerText).map((html) => {
            idl_strings.push(html);
            let pre = document.createElement('pre');
            let code = document.createElement('code');
            code.innerText = html + '\n';
            pre.appendChild(code);
            document.body.appendChild(pre);
        })
    }

})

for (let html of idl_strings) {
    let reg = /HTML[a-zA-Z]*Element/g;
}