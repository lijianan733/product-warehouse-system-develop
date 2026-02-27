/**
 * Created by xiu on 2022/8/17.
 * 封装viewer 展示image
 */

/**
 * 使用该组件时 要在main.html中引入这三个文件
 * <script src="../../ClientLibs/jquery/jquery.js"></script>
 * <link rel="stylesheet" href="../../ClientLibs/jquery/viewer.css">
 * <script src="../../ClientLibs/jquery/viewer.js"></script>
 * */
/**注意点 不要放在click事件中做触发 建议放在afterrender中*/

/**模板  *为必填项 其他皆是可配置且有默认值

 */
Ext.define('Ext.ux.window.ImageViewer', {
    extend: 'Ext.Component',
    alias: 'widget.imageviewer',
    layout: 'vbox',
    border: false,
    actionItem: '', // 图片组件
    imageSrc: '',
    winConfig: null,
    viewerConfig: null, // 具体配置查看对应的官方文档 https://fengyuanchen.github.io/viewerjs
    win: null,
    viewer: null,
    extraImageUrls: null,

    initComponent: function () {
        var me = this,
            {extraImageUrls, navbar} = me;

        me.viewerConfig = Ext.Object.merge({
            title: '',
            navbar: navbar,
            toolbar: true,
        }, me.viewerConfig);

        var pictures = document.getElementById(me.actionItem);

        // 检查 extraImageUrls 是否存在且为非空数组
        if (extraImageUrls && extraImageUrls.length) {
            // 遍历 imageUrls 数组并插入新的 img 元素
            extraImageUrls.forEach(function (url, index) {
                var img = document.createElement('img'); // 创建新的 img 元素
                img.src = url; // 设置 img 的 src 属性
                img.className = 'imgAutoSize'; // 修正为 className
                img.id = `image-1022${index}-img`;
                pictures.appendChild(img); // 将新创建的 img 元素添加到 pictures 组件中
            });
        }

        var imgNode = pictures.getElementsByTagName('img');

        // 该组件是通过点击创建一个空容器
        if (imgNode.length) {
            var uuid = JSGetUUID();
            imgNode[0].onclick = function () {
                me.win = Ext.create('Ext.window.Window', Ext.Object.merge({
                    id: uuid,
                    imageViewer: me,
                    width: '70%',
                    height: '90%',
                    minWidth: 600,
                    layout: 'fit',
                    title: 'Image',
                    modal: true,
                    constrain: true,
                    maximizable: true,
                    listeners: {
                        beforerender: function (view) {
                            var img_url = me.imageSrc;
                            var img = new Image();
                            img.src = img_url;
                            img.onload = function () {
                                var title = JSCreateFont('white', true, `&nbsp;&nbsp;&nbsp;实际宽高为: ${img.width}px * ${img.height}px`);
                                view.setTitle(view.title + title);
                            }
                        },
                        close: function () {
                            if (me.viewer) {
                                me.viewer.destroy(); // 销毁 Viewer 实例
                                me.viewer = null; // 清空引用
                            }
                        }
                    }
                }, me.winConfig));

                me.win.show();

                // 重新初始化 Viewer
                var options = Ext.Object.merge({
                    title: true,
                    button: false,
                    fullscreen: false,
                    diyUrl: me.imageSrc,
                    container: uuid + '-body',
                }, me.viewerConfig);

                // 确保在每次打开窗口时都重新初始化 Viewer
                me.viewer = new window.Viewer(pictures, options);
            };
        }

        me.callParent();
    }
});