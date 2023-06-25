const start = require('./domAnalyze');

const html = `<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <style>

    </style>
</head>
<body>
    <div id="id" class="classname">app 112233</div>
</body>
</html>`

let current = start;
for(let c of html) {
    console.log(c, current.name)
    current = current(c);
}