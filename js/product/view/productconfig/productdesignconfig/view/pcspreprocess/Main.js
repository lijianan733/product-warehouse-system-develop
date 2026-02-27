Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productdesignconfig.view.pcspreprocess.view.ManageCommonConfigGridPanel'
])
Ext.onReady(function () {
    var controller = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.pcspreprocess.controller.Controller');
    var PMVTId = JSGetQueryString('PMVTId');
    var mvtType = JSGetQueryString('mvtType');
    var overrideConfigId = JSGetQueryString('overrideConfigId');
    if (mvtType == 'mmvt') {
        var relateConfigTab = window.parent.Ext.getCmp('relateConfigTab');
        var mmvtId = relateConfigTab.mmvtId;
        var contentData = JSBuildMaterialContentData(mmvtId);
    } else {
        var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');//最外面的tabs
        var productId = builderConfigTab.productId;
        var contentData = controller.buildPMVTContentData(productId);
        var materialContextData = JSBuildMaterialContentData(PMVTId, 'materialAttrs');
        contentData = contentData.concat(materialContextData);
        contentData.push({
            key: 'index',
            type: 'other',
            valueType: 'Number',
            selectType: 'NON',
            attrOptions: [],
            required: true,
            displayName: 'index',
            keyType: 'skuId',
            path: 'args.context',//该属性在上下文中的路径
            attributeInfo: {},
            id: 'index',
            allowArgsToAttrs: false,
            code: 'index'
        });
        JSAddExtraContextData(contentData, 'args.context');
        contentData.push({
            key: 'itemQty',
            type: 'itemQty',
            valueType: 'Number',
            selectType: 'NON',
            attrOptions: [],
            required: true,
            displayName: 'itemQty',
            path: 'args.context',//该属性在上下文中的路径
            attributeInfo: {},
            id: 'itemQty',
            allowArgsToAttrs: false,
            code: 'itemQty'
        })
    }
    var contentAttributeStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
        storeId: 'contentAttributeStore',
        data: contentData
    });
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit'
    });
    var commonGrid = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.pcspreprocess.view.ManageCommonConfigGridPanel', {
        width: '100%',
        title: i18n.getKey('通用PCS预处理配置'),
        PMVTId: PMVTId,
        overrideConfigId: overrideConfigId,
        height: 350,
        contextStore: contentAttributeStore,
        contentData: contentData
    });
    var gridConfigPanel = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.pcspreprocess.view.ManageSpecialConfigPanel', {
        width: '100%',
        title: i18n.getKey('grid') + i18n.getKey('PCS预处理配置'),
        PMVTId: PMVTId,
        overrideConfigId: overrideConfigId,
        flex: 1,
        contextStore: contentAttributeStore,
        contentData: contentData
    });
    var tab = Ext.create('Ext.tab.Panel', {
        items: [commonGrid, gridConfigPanel]
    });
    tab.contentData = contentData;//把改产品用到的属性上下文存在tab中
    page.add(tab);

});
