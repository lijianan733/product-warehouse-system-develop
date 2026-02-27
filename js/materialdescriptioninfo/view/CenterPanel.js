/**
 * @author xiu
 * @date 2023/4/24
 */
Ext.define('CGP.materialdescriptioninfo.view.CenterPanel', {
    extend: 'Ext.panel.Panel',
    alias: 'widget.centerpanel',
    layout: 'fit',
    componentInit: false,
    rtTypeInfo: null,
    selectedPath: null,
    materialInfo: null,//物料具体信息
    productAttributeContext: null,//产品的上下文信息
    materialAttributeContext: null,//物料的上下文信息
    initComponent: function () {
        var me = this;
        me.productAttributeContext = [];
        me.propertysimplifyconfigController = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.propertysimplifyconfig.controller.Controller');
        me.callParent(arguments);
        //创建存放上下文的store,根据传进来的物料id,取到对应的rtType具体数据，
        // 如果是smt直接用spuRtType,如果是smu使用parentMaterialType
        //所有的上下文
        Ext.create('CGP.common.condition.store.ContentAttributeStore', {
            storeId: 'contentAttributeStore',
            data: []
        });
        //物料的上下文
        Ext.create('CGP.common.condition.store.ContentAttributeStore', {
            storeId: 'materialContextStore',
            data: []
        });
        //产品的上下文
        Ext.create('CGP.common.condition.store.ContentAttributeStore', {
            storeId: 'productContextStore',
            data: []
        });
        me.on('afterrender', function () {
            //初始化就加载产品的上下文信息
            var productId = JSGetQueryString('productId');
            if (productId) {
                me.productAttributeContext = JSBuildProductContentData(productId, 'args.context.productAttributeValueTemp');
                var productContextStore = Ext.data.StoreManager.get('productContextStore');
                productContextStore.proxy.data = productContextStore.proxy.data.concat(me.productAttributeContext);
                productContextStore.load();
            }
        });
    },
    refreshData: function (data, materialId, path, isMaterial, selectId) {
        var me = this;
        var dataId = data.id;
        var form = Ext.create('CGP.materialdescriptioninfo.view.MaterialInfo', {
            itemId: 'textparameterEditForm',
            title: i18n.getKey('baseInfo'),
            width: "100%",
            data: data,
            path: path,
            dataId: dataId,
            selectId: selectId,
            isMaterial: isMaterial,
            materialId: materialId,
            selectedPath: me.selectedPath,
            listeners: {
                render: function (comp) {
                    setTimeout(item => {
                        comp.initData = comp.getValue();
                    }, 500)
                }
            }
        });
        if (!me.componentInit) {
            me.add(form);
            me.componentInit = true;
        }

        //异步获取物料信息，和对应rtType信息
        //如果是在产品层级，则还需要把产品的上下文加入
        me.materialAttributeContext = [];
        var materialUrl = adminPath + 'api/materials/' + selectId;
        var contentAttributeStore = Ext.data.StoreManager.get('contentAttributeStore');
        var materialContextStore = Ext.data.StoreManager.get('materialContextStore');
        contentAttributeStore.proxy.data = [];
        materialContextStore.proxy.data = [];
        JSAjaxRequest(materialUrl, 'GET', false, null, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    me.materialInfo = responseText.data;
                    me.rtTypeInfo = me.materialInfo.spuRtType || me.materialInfo?.spuRtTypeRtObject?.rtType;
                    if (me.rtTypeInfo) {
                        me.materialAttributeContext = me.propertysimplifyconfigController.buildContentData(me.rtTypeInfo._id, 'args.context.materialAttribute');
                        contentAttributeStore.proxy.data = contentAttributeStore.proxy.data.concat(me.materialAttributeContext);
                        materialContextStore.proxy.data = materialContextStore.proxy.data.concat(me.materialAttributeContext);
                    }
                    contentAttributeStore.proxy.data = contentAttributeStore.proxy.data.concat(me.productAttributeContext);
                    contentAttributeStore.load();
                    materialContextStore.load();
                }
            }
        });
    }
})