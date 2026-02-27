/**
 * @author nan
 * @date 2025/8/18
 * @description TODO
 */
Ext.onReady(function () {
    var navigationId = JSGetQueryString('navigationId');
    var productBomConfigId = JSGetQueryString('productBomConfigId');
    var productViewConfigId = JSGetQueryString('productViewConfigId');
    var haveRootNode = JSGetQueryString('haveRootNode');
    var productId = JSGetQueryString('productId');
    var contentData = JSBuildProductContentData(productId);
    //添加一个名为index的属性,该属性代表该导航项的位置
    contentData.push({
        key: 'index',
        type: 'other',
        valueType: 'Number',
        selectType: 'NON',
        attrOptions: [],
        required: true,
        displayName: '导航项index',
        keyType: 'skuId',
        path: 'args.context',//该属性在上下文中的路径
        attributeInfo: {},
        id: 'index',
        allowArgsToAttrs: false,
        code: 'index'
    });
    JSAddExtraContextData(contentData,   'args.context');
    Ext.create('CGP.common.condition.store.ContentAttributeStore', {
        storeId: 'contentAttributeStore',
        data: contentData
    });
    var treePanel = Ext.create("CGP.product.view.productconfig.productviewconfig.view.navigationV4.view.NavigationTree", {
        navigationId: navigationId,
        productViewConfigId: productViewConfigId,
        productBomConfigId: productBomConfigId,
        haveRootNode: haveRootNode
    });
    var infoTab = Ext.create('CGP.product.view.productconfig.productviewconfig.view.navigationV4.view.InfoForm', {
        productViewConfigId: productViewConfigId,
        navigationId: navigationId,
        productBomConfigId: productBomConfigId,
        title: i18n.getKey('detail')
    });
    var skuAttributesStore = Ext.create('CGP.product.view.managerskuattribute.store.SkuAttributeGridStore', {
        storeId: 'skuAttributeStore',
        autoLoad: true,
        aimUrlId: productId
    });
    var skuAttributesStore2 = Ext.create('CGP.product.view.managerskuattribute.store.SkuAttributeGridStore', {
        storeId: 'skuAttributeStore2',
        autoLoad: true,
        aimUrlId: productId
    });
    var treePanel1 = Ext.create('Ext.tree.Panel', {
        store: Ext.create('CGP.product.view.productconfig.productviewconfig.view.navigationV3.store.SimplifyBomNodeTreeStore', {
            storeId: 'simplifyBomNodeTreeStore',
            productViewConfigId: productViewConfigId,
            root: 'root',//root表示要查询哪个节点下的数据,
            listeners:{
                load:function () {
                    console.log(arguments);
                }
            }
        }),
        columns: [{
            xtype: 'treecolumn',
            dataIndex: '_id',
        }],
      
    });
    treePanel1.expandAll();
    
    Ext.create('Ext.container.Viewport', {
        title: i18n.getKey("navigation") + i18n.getKey('config'),
        layout: "border",
        defaults: {
            split: true,
            hideCollapseTool: true
        },
        items: [treePanel, infoTab]
    })
});