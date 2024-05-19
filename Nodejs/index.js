// console.log(JSON.stringify(process, null, 2))
/*	
function fn() {
	function fn2() {
		function fn3() {
			function fn4() {
				//console.trace()
				if (Math.random() < 0.7) {
					//throw new Error('fn4 err')
					setTimeout( ()=> { throw new Error('fn4 err')}, 0 )
				} else {
					function fn5() {
						function fn6() {
							console.log(6)
						}
						fn6()
						console.log(5)
					}
					fn5()
				}
			}
			fn4()
			console.log(3)
		}
		fn3()
		console.log(2)
	}
	fn2()
	console.log(1)
}
	
try {
	fn()
} catch (err) {
	console.log(err);
}
console.log(7) */

function fn(callback) {
	function fn2() {
		function fn3() {
			function fn4() {
				//console.trace()
				if (Math.random() < 0.7) {
					callback(new Error('fn4 err'))
					//setTimeout( callback(new Error('fn4 err')), 0 )
				} else {
					callback(null, 4)
				}
			}
			fn4()
			console.log(3)
		}
		fn3()
		console.log(2)
	}
	fn2()
	console.log(1)
}

fn(function(err, res) {
	if (err) {
		console.log(err)
	} else {
		console.log(res)
	}
})
console.log(5)
/*
function fn() {
	function fn2() {
		function fn3() {
			function fn4() {
				//console.trace()
				if (Math.random() < 0.7) {
					throw new Error('fn4 err')
				} else {
					function fn5() {
						function fn6() {
							console.log(6)
						}
						fn6()
						console.log(5)
					}
					fn5()
				}
			}
			try{
				fn4()
			} catch(err) {
				console.log('-4444--', err)
			}
			
			console.log(3)
		}
		fn3()
		console.log(2)
	}
	fn2()
	console.log(1)
}
fn();
(function(){
	console.log(8)
})() */