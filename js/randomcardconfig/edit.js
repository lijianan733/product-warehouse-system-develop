/**
 * @author xiu
 * @date 2025/8/26
 */
Ext.Loader.syncRequire([
    'CGP.randomcardconfig.view.CreateBaseInfo',
    'CGP.randomcardconfig.view.CreatePricePartConfig'
])
Ext.onReady(function () {
    var controller = Ext.create('CGP.randomcardconfig.controller.Controller'),
        designConfigId = JSGetQueryString('designConfigId')
    
    controller.originData = controller.getDesignMethodConfigDataV2(designConfigId);

    Ext.create('Ext.container.Viewport', {
        layout: 'fit',
        items: [
            Ext.create('Ext.tab.Panel', {
                items: [
                    {
                        xtype: 'base_info',
                        itemId: 'baseInfo',
                        controller: controller,
                    },
                    {
                        xtype: 'price_part_config',
                        itemId: 'pricePartConfig',
                        controller: controller,
                    }
                ],
            })
        ],
    })
});
