/**
 *  Excel to JSON
 *
 */

var xlsx = require('node-xlsx');
var fs = require('fs');
var path = require('path');
var log4js = require('log4js').getLogger('');
var async = require("async");
var util = require("util");

/**
 * 检查创建文件夹
 *
 * @param  {String} url 指定文件夹路径
 * @param  {Number} mode 目录权限
 * @return {Void}
 */
function mkdirSync(url, mode) {

	var arr = url.split('/');

	mode = mode || 0755;

	if (arr[0] === '.') { //处理 ./aaa
		arr.shift();
	}
	if (arr[0] == '..') { //处理 ../ddd/d
		arr.splice(0, 2, arr[0] + '/' + arr[1])
	}

	function inner(cur) {
		if (!fs.existsSync(cur)) { //不存在就创建一个
			fs.mkdirSync(cur, mode)
		}
		if (arr.length) {
			inner(cur + '/' + arr.shift());
		}
	}
	arr.length && inner(arr.shift());
};

/**
 * json转换为字符串
 *
 * @param  {Object} 指定json
 * @return {String}
 */
function jsonToStr(a) {
	function j(a, b) {
		var c, d, g, k, l = e,
			m, n = b[a];
		n && typeof n == "object" && typeof n.toJSON == "function" && (n = n.toJSON(a));
		typeof h == "function" && (n = h.call(b, a, n));
		switch (typeof n) {
			case "string":
				return i(n);
			case "number":
				return isFinite(n) ? String(n) : "null";
			case "boolean":
			case "null":
				return String(n);
			case "object":
				if (!n) return "null";
				e += f;
				m = [];
				if (Object.prototype.toString.apply(n) === "[object Array]") {
					k = n.length;
					for (c = 0; c < k; c += 1) m[c] = j(c, n) || "null";
					g = m.length === 0 ? "[]" : e ? "[\n" + e + m.join(",\n" + e) + "\n" + l + "]" : "[" + m.join(",") + "]";
					e = l;
					return g
				}
				if (h && typeof h == "object") {
					k = h.length;
					for (c = 0; c < k; c += 1) {
						d = h[c];
						if (typeof d == "string") {
							g = j(d, n);
							g && m.push(i(d) + (e ? ": " : ":") + g)
						}
					}
				} else
					for (d in n)
						if (Object.hasOwnProperty.call(n, d)) {
							g = j(d, n);
							g && m.push(i(d) + (e ? ": " : ":") + g)
						}
				g = m.length === 0 ? "{}" : e ? "{\n" + e + m.join(",\n" + e) + "\n" + l + "}" : "{" + m.join(",") + "}";
				e = l;
				return g
		}
	}

	function i(a) {
		d.lastIndex = 0;
		return d.test(a) ? '"' + a.replace(d, function(a) {
			var b = g[a];
			return typeof b == "string" ? b : "\\u" + ("0000" + a.charCodeAt(0).toString(16)).slice(-4)
		}) + '"' : '"' + a + '"'
	}

	function b(a) {
		return a < 10 ? "0" + a : a
	}
	if (typeof Date.prototype.toJSON != "function") {
		Date.prototype.toJSON = function(a) {
			return isFinite(this.valueOf()) ? this.getUTCFullYear() + "-" + b(this.getUTCMonth() + 1) + "-" + b(this.getUTCDate()) + "T" + b(this.getUTCHours()) + ":" + b(this.getUTCMinutes()) + ":" + b(this.getUTCSeconds()) + "Z" : null
		};
		String.prototype.toJSON = Number.prototype.toJSON = Boolean.prototype.toJSON = function(a) {
			return this.valueOf()
		}
	}
	var c = /[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
		d = /[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
		e, f, g = {
			"\b": "\\b",
			"\t": "\\t",
			"\n": "\\n",
			"\f": "\\f",
			"\r": "\\r",
			'"': '\\"',
			"\\": "\\\\"
		},
		h;

	var d;
	e = "";
	f = '\t';
	h = null;
	if (!b || typeof b == "function" || typeof b == "object" && typeof b.length == "number") {
		return j("", {
			"": a
		});
	}
	throw new Error("JSON.stringify")
}

/*
 * json文件导出
 */
function exportJsonFile(file, outputPath, cb) {

	var fileName = path.basename(file).split('.')[0];
	if (fileName[0] == '~') {
		cb(true);
		return;
	}
	
	try {
		// 解析 excel文件
		var excel = xlsx.parse(file);

		if (excel.length <= 0) {
			log4js.error('worksheets.length <= 0 [ %s ][ %d ]', file, excel.length);
			cb(true);
			return;
		};

		for(var j = 0; j < excel.length; ++j){
			var worksheets = excel[j];
			
			if (worksheets.data.length <= 1) {
				log4js.error('worksheets.data.length <= 1 [ %s ][ %d ]', file, worksheets.data.length);
				log4js.error(JSON.stringify(worksheets));
				cb(true);
				return;
			};
			// 遍历获取表头
			var header = [];
			var data = worksheets.data[0];
			if (data.length <= 1) {
				log4js.error('header data.length <= 1 [ %s ][ %d ]', file, data.length);
				cb(true);
				return;
			};
			for (var i in data) {
				if (data[i]) {
					header.push(data[i]);
				}
			}
			var annotation = {};
			// 遍历获取注释
			{
				var note = worksheets.data[1];
				if (note.length <= 1) {
					log4js.error('body note.length <= 1 [ %s ][ %d ]', file, i);
					cb(true);
					return;
				};
				// 默认第一个字段为key
				if (!note[0]) {
					log4js.error("annotation is NULL");
					cb(true);
					return;
				}
				for (var n = 0; n < header.length; ++n) {
					if (note[n]) {
						annotation[header[n]] = note[n];
					} else {
						annotation[header[n]] = '';
					}

				}
			}

			var exportJson = {};
			var exportJson_server = {};
			
			// 遍历获取数据文件
			for (var i = 3; i < worksheets.data.length; ++i) {
				var data = worksheets.data[i];
				if (data.length <= 1) {
					log4js.info('[%s]表中sheet[%d]有[%d]行空数据,被遗弃,请检查导出JSON数据是否正常！', file, j, i);
					break;
				};
				// 默认第一个字段为key
				if (typeof data[0] == 'undefined') {
					continue;
				}
				if(data[0] == "#")
					continue;
				var key = data[0];
				var vtypes = worksheets.data[2];
				var valueType = "";
				var json = {};
				var json_sever = {};
				for (var n = 1; n < header.length; ++n) {
					if (typeof data[n] !== 'undefined') {
						valueType = vtypes[n];
						// log4js.info('valueType:',valueType)
						if(valueType.startsWith("INT")){
							data[n] = parseFloat(data[n].toFixed(0)); // 转换数字格式
						}else if(valueType.startsWith("FLOAT")){
							data[n] = parseFloat(data[n].toFixed(2)); // 转换数字格式
						}else if(valueType.startsWith("STRING")){
							// data[n] = data[n].replace(/[ ]/g, " "); // for charcode 160 
						}else if(valueType.startsWith("LIST")){
							data[n] = data[n].split(',');
						}else if(valueType.startsWith("MAP")){
							let arr = data[n].split('_');
							let kv = '';
							let map = [];
							for(var j = 0; j < arr.length; ++j){
								kv = arr[j].split(":");
								let cfg = {};
								cfg[kv[0]] = kv[1];
								map.push(cfg);
							}
							data[n] = map;
						}

						if(valueType.endsWith("_C")){
							json[header[n]] = data[n];
						}else if(valueType.endsWith("_S")){
							json_sever[header[n]] = data[n];
						}else if(valueType != "INVALID"){
							json[header[n]] = data[n];
							json_sever[header[n]] = data[n];
						}
						
					} else {
						log4js.error('[ %s ] 第[ %d ]行 第[ %d ] 列数值为空', file, i + 1, n + 1);
						json[header[n]] = '0';
						json_sever[header[n]] = '0';
					}

				}
				exportJson['' + key] = json;

				exportJson_server['' + key] = json_sever;
			}

			mkdirSync(outputPath + "/client");
			fs.writeFile(outputPath + "/client/" + worksheets.name + '.json', jsonToStr(exportJson), ['ANSI', 0666, 'w'], (err)=>{
				
			});
			mkdirSync(outputPath + "/server")
			fs.writeFile(outputPath + "/server/" + worksheets.name + '.json', jsonToStr(exportJson_server), ['ANSI', 0666, 'w'], (err)=>{
				
			});
		}
		log4js.info('exportJsonFile[ %s ]', file);
		cb(false, fileName);
	} catch (e) {
		log4js.error(file);
		log4js.error(e);
		cb(true);
	};
};

function delDir(path){
    let files = [];
    if(fs.existsSync(path)){
        files = fs.readdirSync(path);
        files.forEach((file, index) => {
            let curPath = path + "/" + file;
            if(fs.statSync(curPath).isDirectory()){
                delDir(curPath); //递归删除文件夹
            } else {
                fs.unlinkSync(curPath); //删除文件
            }
        });
        fs.rmdirSync(path);  // 删除文件夹自身
    }
}

/*
 * 查找excel文件
 */
function findExcelFile() {
	// 输入的参数  输出地址 输入地址
	var inputPath =  process.argv[2];
	var outputPath = process.argv[3] + '/';
	var files = fs.readdirSync(inputPath);
	var excelFiles = [];
	for (var i in files) {
		var file = inputPath + '/' + files[i];
		var fileName = path.basename(file);
		if (path.extname(file) == '.xlsx' && fileName[0] != ".") {
			excelFiles.push(file);
		}
	}

	delDir(outputPath)

	var len = excelFiles.length;
	var count = 0;
	async.whilst(
		function() {
			return count < len
		},
		function(cb) {
			exportJsonFile(excelFiles[count], outputPath, function(error, fileName) {
				
				count++;
				cb();
			})
		},
		function(err) {
			
		});
}

findExcelFile();