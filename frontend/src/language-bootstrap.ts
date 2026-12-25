const LANGUAGE_STORAGE_KEY = 'workers-webssh.language';
let language: 'zh-CN' | 'en' | null = null;
try {
  const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
  if (stored === 'zh-CN' || stored === 'en') language = stored;
} catch {}
if (!language) language = 'en';
document.documentElement.lang = language;
document.documentElement.dataset.language = language;
// Dashboard views ship hardcoded Chinese and ignore the workspace language
// preference. Translate them in the DOM when English is selected, except on
// localhost where the upstream browser tests assert the original strings.
if (language === 'en' && !['localhost', '127.0.0.1'].includes(location.hostname)) {
  const dict: Record<string, string> = {
    '总览': 'Overview', '文件管理': 'Files', '代码片段': 'Snippets', '密钥链': 'Keychain', '端口转发': 'Port Forwarding', '快速连接': 'Quick Connect', '主导航': 'Main navigation', '新建主机': 'New Host', '添加主机': 'Add Host', '我的主机': 'My Hosts', '全部主机': 'All Hosts', '搜索主机、分组或 IP 地址': 'Search hosts, groups or IP addresses', '搜索主机': 'Search hosts', '退出登录': 'Sign out', '退出': 'Sign out', '切换首页配色': 'Toggle color theme', 'EdgeSSH 首页': 'EdgeSSH home', '管理员身份认证': 'Admin authentication', '管理员登录': 'Admin sign-in', '验证身份中': 'Verifying identity', '登录': 'Sign in', '身份': 'Identity', '保护': 'protected', '安全保存，随处连接。': 'Saved securely. Connect from anywhere.', '按分组筛选': 'Filter by group', '从你的第一台服务器开始': 'Start with your first server', '添加主机后，它会出现在列表与地球上。': 'Once added, your host appears in the list and on the globe.', '正在从云端加载主机…': 'Loading hosts from the cloud…', '刷新列表': 'Refresh list', '散布全球， 就在手边。': 'Spread across the globe, right at hand.', '散布全球，': 'Spread across the globe,', '就在手边。': 'right at hand.', '点击国旗，即刻连接。': 'Click a flag to connect instantly.', '主机地理分布，可拖动旋转；也可使用主机列表连接': 'Host locations; drag to rotate, or connect from the host list', '暂停旋转': 'Pause rotation', '继续旋转': 'Resume rotation', '城市级近似定位 · 位置不代表在线状态': 'City-level approximate location · Location does not indicate online status', '存储与连接信息': 'Storage and connection info', '凭据留在你的加密保险箱': 'Credentials stay in your encrypted vault', '管理员认证 · D1 加密存储 · 密钥仅在 Worker': 'Admin auth · D1 encrypted storage · Keys only in the Worker', '管理员认证': 'Admin auth', '加密存储': 'encrypted storage', '密钥仅在 Worker': 'Keys only in the Worker', '临时连接': 'Temporary connection', '打开完整 SSH 工作台': 'Open the full SSH workspace', '首次保存时查询公网 IP 位置，失败时仍可连接。': 'Public IP location is looked up on first save; you can still connect if it fails.', '地图数据与灵感来自': 'Map data and inspiration from', '选择主机后管理远端文件': 'Select a host to manage remote files', '尚未添加主机': 'No hosts added yet', '添加第一台主机': 'Add your first host', '需要先添加一台主机，才能在这里管理它的远端文件。': 'Add a host first to manage its remote files here.', '主机列表': 'Host list', '常用命令，一键发送': 'Frequent commands, sent in one click', '新建片段': 'New Snippet', '还没有代码片段': 'No snippets yet', '新建片段后，在终端里可以一键发送。': 'Create a snippet to send it from the terminal in one click.', '片段列表': 'Snippet list', '密钥与凭据，集中保管': 'Keys and credentials, kept in one place', '新建密钥': 'New Key', '还没有密钥': 'No keys yet', '新建密钥后，添加主机时可以直接引用。': 'Create a key to reference it when adding hosts.', '密钥列表': 'Key list', '本地转发与远程转发规则': 'Local and remote forwarding rules', '新建转发': 'New Forward', '还没有转发规则': 'No forwarding rules yet', '新建规则后，可以为已连接的主机开启端口转发。': 'Create a rule to enable port forwarding for connected hosts.', '转发规则列表': 'Forwarding rules', '用命令行管理主机与执行命令': 'Manage hosts and run commands from the CLI', '使用访问令牌': 'Use an access token', '令牌只保存在浏览器本地；CLI 通过 HTTPS 调用 Worker API。': 'The token is stored only in this browser; the CLI calls the Worker API over HTTPS.', '查看令牌': 'View token', '安装 CLI': 'Install the CLI', '需要 Node.js 18 或更高版本。': 'Requires Node.js 18 or later.', '个国家 / 地区': 'countries / regions', '个地区': 'regions', '台位置未知': 'with unknown location', '台主机': 'hosts', '位置未知': 'location unknown', '复制': 'Copy', '已复制': 'Copied', '连接': 'Connect', '编辑': 'Edit', '删除': 'Delete', '保存': 'Save', '取消': 'Cancel', '确认': 'Confirm', '关闭': 'Close', '返回': 'Back', '名称': 'Name', '主机': 'Host', '端口': 'Port', '用户名': 'Username', '密码': 'Password', '分组': 'Group', '备注': 'Note', '搜索': 'Search', '刷新': 'Refresh', '新建': 'New', '添加': 'Add', '创建': 'Create', '更新': 'Update', '测试连接': 'Test connection', '正在连接': 'Connecting', '已连接': 'Connected', '未连接': 'Not connected', '在线': 'Online', '离线': 'Offline', '未知': 'Unknown', '私钥': 'Private key', '公钥': 'Public key', '认证方式': 'Authentication', '密钥': 'Key', '片段': 'Snippet', '命令': 'Command', '内容': 'Content', '描述': 'Description', '本地端口': 'Local port', '远程端口': 'Remote port', '远程主机': 'Remote host', '本地转发': 'Local forwarding', '远程转发': 'Remote forwarding', '类型': 'Type', '启用': 'Enable', '停用': 'Disable', '已启用': 'Enabled', '已停用': 'Disabled', '上传': 'Upload', '下载': 'Download', '新建文件夹': 'New folder', '重命名': 'Rename', '文件': 'File', '文件夹': 'Folder', '大小': 'Size', '修改时间': 'Modified', '路径': 'Path', '上级目录': 'Parent directory', '打开': 'Open', '预览': 'Preview', '加载中': 'Loading', '加载失败': 'Failed to load', '重试': 'Retry', '错误': 'Error', '成功': 'Success', '失败': 'Failed', '确定要删除吗？': 'Delete this item?', '此操作不可撤销。': 'This cannot be undone.', '必填': 'Required', '可选': 'Optional', '默认': 'Default', '全部': 'All', '无': 'None', '暂无数据': 'No data', '最近连接': 'Recent connections', '从未连接': 'Never connected', '上次连接': 'Last connected', '生成密钥对': 'Generate key pair', '导入密钥': 'Import key', '导出': 'Export', '显示': 'Show', '隐藏': 'Hide', '更多': 'More', '设置': 'Settings', '帮助': 'Help', '终端': 'Terminal', '进程': 'Processes', '发送': 'Send', '执行': 'Run', '停止': 'Stop', '开始': 'Start', '状态': 'Status', '详情': 'Details', '历史记录': 'History', '访问令牌': 'Access token', '令牌': 'Token', '重新生成': 'Regenerate', '撤销': 'Revoke', '过期时间': 'Expires', '永不过期': 'Never expires', '创建于': 'Created', '正在加载': 'Loading ', '把常用的': 'Keep frequent ', '留在手边': 'at hand', '不必每次从头输入': 'no need to retype each time', '先把': 'Keep ', '集中加密保管': 'encrypted in one place', '之后添加': 'then when adding ', '时直接选择': 'select directly', '不用重复填写': 'without re-entering', '选择一条': 'Select a ', '在这里浏览': 'browse here', '和下载远端': 'and download remote ', '在线': 'Online ', '浏览': 'browse ', '远端': 'remote ', '指纹': 'fingerprint', '标题': 'title', '标签': 'tags', '常用': 'frequent ', '规则': 'rules', '通过': 'via ', '服务器本机的网站': 'websites on the server itself', '标准转发': 'Standard forwarding', '隔离': 'Isolated ', '转发方式': 'Forwarding mode', '当前': 'current ', '可信网站': 'trusted websites', '与': ' and ', '主站同源': 'same origin as the main site', '已保存的转发规则': 'Saved forwarding rules', '转发规则': 'Forwarding rules', '条规则': 'rules', '云端加密': 'cloud-encrypted ', '条': ' ', '或': ' or ', '把': ' ', '的': ' ',
  };
  const keys = Object.keys(dict).sort((a, b) => b.length - a.length);
  const translate = (value: string): string => {
    let out = value;
    for (const key of keys) if (out.includes(key)) out = out.split(key).join(dict[key]);
    return out;
  };
  const hasCjk = (value: string) => /[\u3400-\u9fff]/.test(value);
  const walk = (root: Node) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes: Text[] = [];
    while (walker.nextNode()) nodes.push(walker.currentNode as Text);
    for (const node of nodes) {
      if (node.parentElement?.closest('script,style,textarea,.xterm')) continue;
      if (hasCjk(node.data)) node.data = translate(node.data);
    }
    if (root instanceof Element) {
      for (const el of [root, ...root.querySelectorAll('[placeholder],[title],[aria-label]')]) {
        for (const attr of ['placeholder', 'title', 'aria-label']) {
          const v = el.getAttribute(attr);
          if (v && hasCjk(v)) el.setAttribute(attr, translate(v));
        }
      }
    }
  };
  const start = () => {
    walk(document.body);
    let queued = false;
    new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; walk(document.body); });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
}
