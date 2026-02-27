/**
 * @Description: js文件全部加载后进行的操作
 * @author nan
 * @date 2023/7/13
 */
//加载网站独有文件
document.write('<script type="text/javascript" charset="UTF-8" src="' +
    p + 'ClientLibs/exclusive/js/valueexcombined.js' + '?v=' + cacheVersion + '"></script>');
//网站独有配置

//4.获取网站配置信息
JSGetWebsiteConfig();
//5.获取网站模式
//getWebsiteMode();
Ext.create('Ext.ux.Initialization');
