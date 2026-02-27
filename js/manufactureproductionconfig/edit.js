/**
 * @author xiu
 * @date 2025/5/15
 */
Ext.Loader.syncRequire([
    'CGP.manufactureproductionconfig.model.ManufactureproductionconfigModel',
    'CGP.manufactureproductionconfig.controller.Controller',
])
Ext.onReady(function () {
    Ext.create('CGP.manufactureproductionconfig.view.CreateEditPage', {
        block: 'manufactureproductionconfig',
        gridPage: 'main.html',
    })
});
