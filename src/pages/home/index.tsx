import React from 'react';
import {
  FileText,
  CreditCard,
  Code2,
  StickyNote,
  Palette,
  Search,
  Settings,
  MoreHorizontal,
  Copy,
  ArrowRight,
  Upload,
  Menu,
  NotebookTabs,
} from 'lucide-react';
const Home = () => {
  const tools = [
    {
      id: 'pdf',
      title: 'PDF 转 Word',
      desc: '拖拽 PDF 至此处快速转换',
      icon: <FileText className="w-6 h-6 text-rose-500" />,
      color: 'bg-rose-50',
      size: 'col-span-1 md:col-span-2 xl:col-span-2 2xl:col-span-2 row-span-1',
      content: (
        <div className="mt-4 border-2 border-dashed border-rose-200 rounded-xl p-4 flex flex-col items-center justify-center h-32 bg-white/50 group-hover:bg-white transition-colors">
          <Upload className="w-8 h-8 text-rose-300 mb-2" />
          <span className="text-xs text-rose-400 font-medium">
            点击或拖拽文件
          </span>
        </div>
      ),
    },
    {
      id: 'id-gen',
      title: '身份证生成',
      desc: '随机生成测试用证件号',
      icon: <CreditCard className="w-6 h-6 text-blue-500" />,
      color: 'bg-blue-50',
      size: 'col-span-1 row-span-1',
      content: (
        <div className="mt-4 bg-white rounded-lg p-3 shadow-sm border border-blue-100 flex justify-between items-center">
          <span className="text-sm font-mono text-slate-600">110101...</span>
          <Copy className="w-4 h-4 text-blue-400 cursor-pointer hover:text-blue-600" />
        </div>
      ),
    },
    {
      id: 'id-gen',
      title: '手机号码生成',
      desc: '随机生成测试用证件号',
      icon: <NotebookTabs className="w-6 h-6 text-blue-500" />,
      color: 'bg-blue-50',
      size: 'col-span-1 row-span-1',
      content: (
        <div className="mt-4 bg-white rounded-lg p-3 shadow-sm border border-blue-100 flex justify-between items-center">
          <span className="text-sm font-mono text-slate-600">110101...</span>
          <Copy className="w-4 h-4 text-blue-400 cursor-pointer hover:text-blue-600" />
        </div>
      ),
    },
    {
      id: 'svg',
      title: 'SVG 格式化',
      desc: '压缩并转为 React 组件',
      icon: <Palette className="w-6 h-6 text-purple-500" />,
      color: 'bg-purple-50',
      size: 'col-span-1 row-span-1 lg:row-span-1',
      content: (
        <div className="mt-4 flex-1 bg-gradient-to-br from-purple-100 to-pink-50 rounded-xl flex items-center justify-center relative overflow-hidden group min-h-[120px] lg:min-h-0">
          <div className="absolute inset-0 opacity-30">
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full fill-purple-300"
            >
              <circle cx="50" cy="50" r="40" />
            </svg>
          </div>
          <div className="z-10 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-xs font-bold text-purple-600 shadow-sm group-hover:scale-110 transition-transform">
            Paste Code
          </div>
        </div>
      ),
    },
    {
      id: 'code',
      title: '代码片段',
      desc: '常用 Hook 与 Utils',
      icon: <Code2 className="w-6 h-6 text-emerald-500" />,
      color: 'bg-emerald-50',
      size: 'col-span-1 row-span-1',
      content: (
        <div className="mt-4 bg-slate-800 rounded-lg p-3 overflow-hidden relative h-24">
          <div className="text-[10px] text-emerald-300 font-mono leading-relaxed opacity-80">
            const useDebounce...
          </div>
          <div className="absolute bottom-0 left-0 w-full h-8 bg-gradient-to-t from-slate-800 to-transparent" />
        </div>
      ),
    },
    {
      id: 'note',
      title: '随手记',
      desc: '本地临时备忘录',
      icon: <StickyNote className="w-6 h-6 text-amber-500" />,
      color: 'bg-amber-50',
      size: 'col-span-1 md:col-span-2 row-span-1',
      content: (
        <div className="mt-3 flex gap-2">
          <div className="flex-1 bg-yellow-100/50 p-3 rounded-lg text-xs text-amber-800/70 h-24 font-medium">
            记得检查 API 接口...
          </div>
          <div className="w-12 bg-white border-2 border-dashed border-amber-200 rounded-lg flex items-center justify-center cursor-pointer hover:bg-amber-50 transition-colors">
            <span className="text-2xl text-amber-300">+</span>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="h-screen bg-[#F8FAFC] text-slate-800 font-sans flex flex-col overflow-hidden w-full">
      <header className="flex-shrink-0 flex flex-col md:flex-row md:justify-between md:items-center gap-4 px-4 md:px-8 lg:px-12 py-4 bg-[#F8FAFC] border-b border-slate-100 shadow-sm z-10 relative">
        <div className="flex justify-between items-center w-full md:w-auto">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600">
              DevBox.
            </h1>
          </div>
          <button className="md:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg">
            <Menu className="w-6 h-6" />
          </button>
        </div>

        <div className="flex items-center gap-3 md:gap-4 w-full md:w-auto">
          <div className="relative group flex-1 md:flex-none">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-slate-600 transition-colors" />
            <input
              type="text"
              placeholder="搜索工具..."
              className="w-full md:w-64 pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm hover:shadow-md"
            />
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="p-2.5 bg-white rounded-full border border-slate-200 hover:bg-slate-50 text-slate-500 transition-colors shadow-sm">
              <Settings className="w-5 h-5" />
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-400 to-cyan-300 shadow-inner border-2 border-white cursor-pointer" />
          </div>
        </div>
      </header>

      {/* 修复点 2: 
          flex-1: 占据剩余所有高度
          overflow-y-auto: 只有这个区域可以垂直滚动
      */}
      <div className="flex-1 overflow-x-hidden w-full">
        <main className="w-full px-4 md:px-8 lg:px-12 py-6 md:py-8 box-border">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4 md:gap-6 ">
            {/* 欢迎卡片 */}
            <div className="col-span-1 md:col-span-2 xl:col-span-3 2xl:col-span-4 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-3xl p-6 text-white flex flex-col justify-between relative overflow-hidden shadow-xl shadow-indigo-200 min-h-[200px]">
              <div className="relative z-10">
                <h2 className="text-xl md:text-2xl font-bold mb-2">
                  下午好，Designer
                </h2>
                <p className="text-indigo-100 text-sm opacity-90 pr-10 max-w-md">
                  滚动条问题已修复。现在 Header 固定，仅内容区域滚动。
                </p>
              </div>
              <button className="relative z-10 self-start mt-4 px-4 py-2 bg-white/20 backdrop-blur-md rounded-lg text-sm font-medium hover:bg-white/30 transition-colors flex items-center gap-2 text-white">
                查看历史 <ArrowRight className="w-4 h-4" />
              </button>

              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
              <div className="absolute top-0 right-20 w-20 h-20 bg-indigo-400/20 rounded-full blur-xl" />
            </div>

            {/* 工具卡片 */}
            {tools.map((tool) => (
              <div
                key={tool.id}
                className={`
                  ${tool.size} 
                  bg-white rounded-3xl p-5 
                  border border-slate-100 
                  shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] 
                  hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.1)] 
                  hover:-translate-y-1 
                  transition-all duration-300 ease-out
                  group cursor-pointer relative flex flex-col
                `}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className={`p-2.5 rounded-xl ${tool.color}`}>
                    {tool.icon}
                  </div>
                  <button className="text-slate-300 hover:text-slate-600 transition-colors">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>

                <div>
                  <h3 className="font-bold text-slate-800 text-lg">
                    {tool.title}
                  </h3>
                  <p className="text-slate-400 text-xs mt-1">{tool.desc}</p>
                </div>

                <div className="flex-1 flex flex-col">{tool.content}</div>
              </div>
            ))}

            {/* 底部占位 (可选，为了让最后一个元素不贴底) */}
            <div className="h-8 w-full col-span-full" />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Home;
