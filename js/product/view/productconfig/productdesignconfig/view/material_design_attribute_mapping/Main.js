/**
 * Created by nan on 2020/3/26.
 * 产品物料映射，
 * 1.该产品对应的bom配置对应的物料中，其bom结构要使其完整，即数量范围和其可选件，待定件生成规格配置
 * 2.其对应的spu属性也需要配置完整，即smt节点需要处理
 * 3.MMTId为该design配置关联的bom配置中最新的一个
 */
Ext.Loader.syncRequire([
    'CGP.product.view.managerskuattribute.model.SkuAttributeGridModel',
    'CGP.material.model.BomItem',
]);
Ext.onReady(function () {
    var productId = JSGetQueryString('productId');
    var contentData = JSBuildProductContentData(productId);
    var materialId = JSGetQueryString('materialId');
    //只支持Design属性
    contentData = contentData.filter(function (item) {
        var isDesc = item.isDesc;
        if (isDesc == true) {//Design属性
            return false;
        } else if (item.isSku == false) {//Sku属性
            return true;
        } else {
            return false;
        }
    });
    var contentAttributeStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
        storeId: 'contentAttributeStore',
        data: contentData
    });
    var productConfigDesignId = JSGetQueryString('productConfigDesignId');
    var configType = JSGetQueryString('configType');
    var controller = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.material_design_attribute_mapping.controller.Controller');
    var materialDetail = controller.getSMTDetail(materialId);
    var skuAttributesStore = Ext.create('CGP.product.view.managerskuattribute.store.SkuAttributeGridStore', {
        storeId: 'skuAttributeStore',
        autoLoad: true,
        aimUrlId: productId
    });
    window.controller = controller;
    var leftBomTree = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.material_design_attribute_mapping.view.LeftBomTree', {
        MMTDetail: materialDetail,
        configType: configType,
        productConfigDesignId: productConfigDesignId,
        itemId: 'lefBomTree',
    });

    var outCenterPanel = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.material_design_attribute_mapping.view.OutCenterPanel', {
        itemId: 'outCenterPanel',
        productConfigDesignId: productConfigDesignId,
        configType: configType,
        MMTDetail: materialDetail,
    });
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'border',
    });
    page.add([leftBomTree, outCenterPanel]);
})


