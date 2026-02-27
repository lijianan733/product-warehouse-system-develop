/**
 * @Description:
 * @author nan
 * @date 2025/4/2
 */

Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.EditTab',
    'CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.model.ProductMaterialViewTypeVersionFiveModel'
])
Ext.onReady(function () {
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit'
    });
    var schemaVersion = JSGetQueryString('schemaVersion');//配置版本'4,'5'
    var editOrNew = JSGetQueryString('recordId');
    var recordId = JSGetQueryString('recordId');
    var productId = JSGetQueryString('productId');
    var productConfigDesignId = JSGetQueryString('productConfigDesignId');
    var productBomConfigId = JSGetQueryString('productBomConfigId');
    var contentData = JSBuildProductContentData(productId);
    var contentAttributeStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
        storeId: 'contentAttributeStore',
        data: contentData
    });
    var tabPanel = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.EditTab', {
        editOrNew: editOrNew,
        recordId: recordId,
        productId: productId,
        schemaVersion: schemaVersion,
        productBomConfigId: productBomConfigId,
        productConfigDesignId: productConfigDesignId
    });
    if (recordId) {
        CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.model.ProductMaterialViewTypeVersionFiveModel.load(recordId, {
            scope: this,
            failure: function (record, operation) {
                //do something if the load failed
            },
            success: function (record, operation) {
                //do something if the load succeeded
                var data = record.getData();
                tabPanel.setValue(data);
            },
            callback: function (record, operation) {
                //do something whether the load succeeded or failed
            }
        })
    }
    page.add(tabPanel);
})
;
