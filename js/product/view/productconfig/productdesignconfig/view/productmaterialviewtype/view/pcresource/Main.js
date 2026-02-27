/**
 * Created by nan on 2021/9/11
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.view.pcresource.store.PCResourceLibraryStore',
    'CGP.businesstype.store.BusinessTypeStore',

])
Ext.onReady(function () {
    var store = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.view.pcresource.store.PCResourceLibraryStore', {
        params: {
            filter: Ext.JSON.encode([{
                name: 'materialViewType._id',
                type: 'string',
                value: JSGetQueryString('MVTId')
            }])
        }
    });
    var mvtType = JSGetQueryString('mvtType');
    var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');
    var businessTypeStore = Ext.create('CGP.businesstype.store.BusinessTypeStore');
    var mmvtTab= window.parent.Ext.getCmp('relateConfigTab_'+ JSGetQueryString('MVTId'));
    var controller = Ext.create('CGP.materialmvt.controller.Controller', {
        mvtId: JSGetQueryString('MVTId'),
        materialId: JSGetQueryString('materialId')
    });
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('PCResource'),
        block: 'pcresource',
        editPage: 'edit.html',
        tbarCfg: {
            btnCreate: {
                handler: function (view) {
                    if(mvtType == 'mmvt'){
                        controller.addNewTab({
                            id: 'MVTPCResourceLibrary_edit',
                            url: path + 'partials/product/productconfig/productdesignconfig/productmaterialviewtype/pcresource/edit.html' +
                                '?MVTId=' + JSGetQueryString('MVTId') +
                                '&clazz=' + JSGetQueryString('clazz'),
                            title: i18n.getKey('create') + '_' + i18n.getKey('业务类型-资源库（MVT层）'),
                            refresh: true
                        })
                    }else{
                        builderConfigTab.addNewTab({
                            id: 'MVTPCResourceLibrary_edit',
                            url: path + 'partials/product/productconfig/productdesignconfig/productmaterialviewtype/pcresource/edit.html' +
                                '?MVTId=' + JSGetQueryString('MVTId') +
                                '&clazz=' + JSGetQueryString('clazz'),
                            title: i18n.getKey('create') + '_' + i18n.getKey('业务类型-资源库（MVT层）'),
                            refresh: true
                        });
                    }
                }
            },
        },
        listeners: {
            afterrender: function () {
                var page = this;
                if (page.mvtClazz == 'com.qpp.cgp.domain.bom.ProductMaterialViewType') {
                    var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');
                    var productId = builderConfigTab.productId;
                    var isLock = JSCheckProductIsLock(productId);
                    if (isLock) {
                        JSLockConfig(page);
                    }
                }
            }
        },
        gridCfg: {
            store: store,
            frame: false,
            columnDefaults: {
                autoSizeColumn: true,
                tdCls: 'vertical-middle'
            },
            editActionHandler: function (gridview, rowIndex, colIndex, view, event, record, dom) {//编辑按钮的操作
                if(mvtType == 'mmvt'){
                    controller.addNewTab({
                        id: 'MVTPCResourceLibrary_edit',
                        url: path + 'partials/product/productconfig/productdesignconfig/productmaterialviewtype/pcresource/edit.html' +
                            '?id=' + record.getId() +
                            '&MVTId=' + JSGetQueryString('MVTId') +
                            '&clazz=' + JSGetQueryString('clazz'),
                        title: i18n.getKey('edit') + '_' + i18n.getKey('业务类型-资源库（MVT层）') + '(' + record.getId() + ')',
                        refresh: true
                    })
                }else{
                    builderConfigTab.addNewTab({
                        id: 'MVTPCResourceLibrary_edit',
                        url: path + 'partials/product/productconfig/productdesignconfig/productmaterialviewtype/pcresource/edit.html' +
                            '?id=' + record.getId() +
                            '&MVTId=' + JSGetQueryString('MVTId') +
                            '&clazz=' + JSGetQueryString('clazz'),
                        title: i18n.getKey('edit') + '_' + i18n.getKey('业务类型-资源库（MVT层）') + '(' + record.getId() + ')',
                        refresh: true
                    });
                }

            },
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    itemId: 'id',
                }, {
                    text: i18n.getKey('description'),
                    dataIndex: 'description',
                    width: 200,
                    itemId: 'description',
                }, {
                    text: i18n.getKey('业务类型'),
                    dataIndex: 'businessLib',
                    itemId: 'businessLib',
                    flex: 1,
                    xtype: 'componentcolumn',
                    renderer: function (value, mateData, record) {
                        return JSCreateHTMLTable([
                            {
                                title: i18n.getKey('id'),
                                value: value._id
                            },
                            {
                                title: i18n.getKey('name'),
                                value: value.name
                            },
                            {
                                title: i18n.getKey('resources') + i18n.getKey('type'),
                                value: value.type.split('.').pop()
                            }
                        ]);

                    }
                },
                {
                    text: i18n.getKey('基础PC资源库'),
                    dataIndex: 'library',
                    itemId: 'library',
                    flex: 2,
                    xtype: 'componentcolumn',
                    renderer: function (value, mateData, record) {
                        mateData.tdAttr = 'data-qtip="查看资源类型"';
                        return {
                            xtype: 'displayfield',
                            value: '<a href="#")>' + value.name + '(' + value._id + ')</a>',
                            listeners: {
                                render: function (display) {
                                    var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                    var ela = Ext.fly(a); //获取到a元素的element封装对象
                                    ela.on("click", function () {
                                        JSOpen({
                                            id: 'pcresourcelibrarypage',
                                            url: path + 'partials/pcresourcelibrary/main.html?_id=' + value._id,
                                            title: i18n.getKey('基础PC资源库'),
                                            refresh: true
                                        });
                                    });
                                }
                            }
                        };
                    }

                },
                {
                    text: i18n.getKey('是否继承产品design层的业务类型'),
                    dataIndex: 'isExtend',
                    itemId: 'isExtend',
                    flex: 2,
                }
            ]
        },
        // 查询输入框
        filterCfg: {
            items: [{
                name: '_id',
                xtype: 'numberfield',
                hideTrigger: true,
                allowDecimals: false,
                fieldLabel: i18n.getKey('id'),
                itemId: 'id'
            }, {
                name: 'name',
                xtype: 'textfield',
                fieldLabel: i18n.getKey('name'),
                itemId: 'name'
            }, {
                name: 'businessLib._id',
                xtype: 'combo',
                fieldLabel: i18n.getKey('业务类型'),
                itemId: 'businessLib',
                editable: false,
                valueField: '_id',
                pageSize: 25,
                matchFieldWidth: false,
                displayField: 'name',
                store: businessTypeStore,
            },]
        }
    });
});
