/**
 * @Description:
 * @author nan
 * @date 2024/2/29
 */
Ext.Loader.syncRequire([
    'CGP.materialmvt.view.RelateConfigTab'
])
Ext.onReady(function () {
    var mmvtId = JSGetQueryString('mmvtId');
    var materialId = JSGetQueryString('materialId');
    var materialClazz = JSGetQueryString('materialClazz');
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit',
        items: [
            {
                xtype: 'tabpanel',
                itemId: 'relateConfigTab',
                id: 'relateConfigTab',
                materialId: materialId,
                mmvtId: mmvtId,
                materialClazz: materialClazz
            }
        ]
    })
    window.iframeTag = 'relateConfig_' + mmvtId;
    window.addEventListener("message", function (event) {
        console.log('子获取' + event.data)
        console.log('信息源：' + event.source.iframeTag)
        if (event.data == `isRelateConfig`) {
            //发信息
            event.source.postMessage(window.iframeTag, '*');
        }
    });
});

