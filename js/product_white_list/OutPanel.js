/**
 * @author nan
 * @date 2026/2/5
 * @description TODO
 */
Ext.onReady(function () {
    var stageUrl = path + 'partials/product_white_list/main1.html?applicationMode=Stage';
    var releaseUrl = path + 'partials/product_white_list/main1.html?applicationMode=Production';
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit',
        items: [
            {
                xtype: 'tabpanel',
                items: [
                    {
                        id: 'stagePage',
                        title: i18n.getKey('stage环境白名单'),
                        html: '<iframe id="tabs_iframe_' + 'productBomConfig' + '" src="' + stageUrl + '" width="100%" height="100%" frameBorder="0" onactivate="Ext.menu.MenuMgr.hideAll();"></iframe>',
                        closable: false
                    },
                    {
                        id: 'releasePage',
                        title: i18n.getKey("release环境白名单"),
                        html: '<iframe id="tabs_iframe_' + 'productImpositionCfg' + '" src="' + releaseUrl + '" width="100%" height="100%" frameBorder="0" onactivate="Ext.menu.MenuMgr.hideAll();"></iframe>',
                        closable: false
                    },
                ]
            }
        ]
    })
});