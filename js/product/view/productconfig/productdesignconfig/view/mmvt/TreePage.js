/**
 * @Description:
 * @author nan
 * @date 2024/3/1
 */
/**
 * 以树状的层次结构管理简易的bom节点配置,
 * 不同的productDesign版本对应一个productBom配置Id,
 * 根据Bom配置id找到对应的物料，该物料的Bom结构就是进行简易化的依据，
 * 根节点的sbomPath为其对应的物料，其余子节点的sbomPath为1其对应的物料节点到根节点的路径，不包含根节点
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productbomconfig.model.ProductBomConfigModel',
    'CGP.product.view.productconfig.productdesignconfig.view.salematerialbommvtmanage.view.BomTree',
    'CGP.product.view.productconfig.productdesignconfig.view.mmvt.view.EditTab'
]);
Ext.onReady(function () {
    var productConfigDesignId = JSGetQueryString('productConfigDesignId');
    var productBomConfigId = JSGetQueryString('productBomConfigId');
    var materialId = JSGetQueryString('materialId');
    var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');
    var page = Ext.create('Ext.container.Viewport', {
        layout: "border",
        defaults: {
            split: true,
            hideCollapseTool: true
        }
    });
    var materialName = '';
    var materialType = '';
    var url = adminPath + 'api/materials/' + materialId;
    JSAjaxRequest(url, "GET", false, null, false, function (require, success, response) {
        if (success) {
            var responseText = Ext.JSON.decode(response.responseText);
            var success = responseText.success;
            if (success) {
                var data = responseText.data;
                materialName = data.name;
                if (data.clazz == 'com.qpp.cgp.domain.bom.MaterialType') {
                    materialType = 'MaterialType'
                } else if (data.clazz == 'com.qpp.cgp.domain.bom.MaterialSpu') {
                    materialType = 'MaterialSpu'
                }
            }
        }
    });
    var treePanel = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.salematerialbommvtmanage.view.BomTree', {
        productConfigDesignId: productConfigDesignId,
        productBomConfigId: productBomConfigId,
        materialId: materialId,
        materialName: materialName,
        mvtType: 'MMVT',
        materialType: materialType,
        builderConfigTab: builderConfigTab
    });
    var centerPanel = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.mmvt.view.EditTab', {
        itemId: 'infoTab',
        title: 'MMVT',
        items: [],
        productConfigDesignId: productConfigDesignId,
        productBomConfigId: productBomConfigId,
    });
    page.add([treePanel, centerPanel]);
})
