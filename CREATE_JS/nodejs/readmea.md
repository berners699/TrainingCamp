#!/usr/bin/env 是一个命令，意思是告诉操作系统这个脚本需要由哪个解释器来执行。
在这个例子中，`#!/usr/bin/env node` 表明这是一个 Node.js 程序，应该使用 `node` 这个命令（通常是 Node.js 的可执行文件）来运行它。

通过这个命令，我们可以通过 Node 来写个脚本， 不需要使用 shell 脚本，
shell 复用性不是特别好， 比如我们想在 Windows 下运行， 那我们就需要写一个 bat 文件。

kill -9 pid 杀死进程， pid 是进程的 ID。


# linux 系统包括 mac 系统，他们都有一个文件是否可执行的要求，chmod +x 
# 统一环境可以使用 docker
# process 和函数一样，它有输入、输出、和返回值，
# 执行 ./run 会启动一个进程，会阻塞命令行， 而 ./run & 不会阻塞命令行。
# ps aux 查看进程，ps aux | grep node 过滤node后的进程， kill -9 pid 杀死进程。
# 调 ps 后给了 aux, node 加 --v, npm run , npm init, 从操作系统的角度理解，是我们给进程传了一个参数，
# 我们的进程可以理解为操作系统级别的一个大函数，

# setInterval(() => console.log('hear beat'), 1000)
# console.log(process.argv) 
./run -n 1 name 2 "hello world"
[
  'F:\\NVM\\nodejs\\node.exe', // 解释器路径
  'G:\\TrainingCamp\\CREATE_JS\\nodejs\\run', // 脚本路径
  '-n', // 脚本参数1
  '1', // 脚本参数2
  'name', // 脚本参数3
  '2', // 脚本参数4
  "hello world"
]
process.exit(0) // 退出进程，退出码默认为0
process.exit(1) // 非正常退出，退出码为1    

# ps aux | grep node 过滤node后的进程， | 符号是管道符，可以把前一个命令的输出作为后一个命令的输入。
# ./run | ./run2
# 通过 | 命令可以实现进程间通信，是用进程间的输入和输出进行管线连接。两个进程有写作关系时可以使用 | 
# | grep 给进程的输出过滤的作用
# > 重定向作用，把进程的输出重定向到文件里。
# 进程特性 #
1. 进程是操作系统分配资源的基本单位，每个进程都有独立的内存空间和数据结构。
2. 进程间通信（IPC）通常通过管道、消息队列、共享内存等方式实现。
3. 在 windows 操作系统下，进程的地址空间锁定为 4 G 的
4. 一个进程超过 4 G 的话，需要用到虚拟内存技术。
# 子进程 #
1. 子进程是父进程创建的，拥有独立的内存空间。
2. child_process.spawn() 方法可以用来创建子进程。
3. 主进程可以杀死子进程，其他关系不可以杀
4. 

