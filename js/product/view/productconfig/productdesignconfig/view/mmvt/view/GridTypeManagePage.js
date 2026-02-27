/**
 * @Description:
 * @author nan
 * @date 2024/3/1
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productdesignconfig.view.mmvt.store.MMVTStoreByDesign',
    'CGP.common.commoncomp.SaleMaterialPathSelector'
])
Ext.define('CGP.product.view.productconfig.productdesignconfig.view.mmvt.view.GridTypeManagePage', {
    extend: 'CGP.common.commoncomp.ManageGrid',
    alias: 'widget.grid_type_manage_page',
    i18nblock: i18n.getKey('materialmvt'),
    block: 'materialmvt',
    editPage: 'edit.html',
    materialPath: null,
    designId: null,
    productBomConfigId: null,
    loadMVTData: function () {
        var me = this;
        me.allMVTData = me.grid.store.proxy.data;
        var filter = me.filter;
        me.grid.store.clearFilter();
        var queryData = filter.getQuery();
        me.grid.store.filter(function (item) {
            var recordData = item.getData();
            var isValid = true;
            queryData.map(function (data) {
                var key = data.name;
                var value = data.value;
                if (recordData[key].indexOf(value) == -1) {
                    isValid = false;
                }
            });
            return isValid;
        })
    },
    constructor: function (config) {
        var me = this,
            designController = Ext.create('CGP.product.view.productconfig.productdesignconfig.controller.Controller'),
            store = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.mmvt.store.MMVTStoreByDesign', {
                designId: config.designId,
                listeners: {
                    load: function () {
                        me.loadMVTData();
                    }
                }
            });
        
        config.tbarCfg = {
            btnCreate: {
                xtype: 'button',
                disabled: true,
            },
            btnDelete: {
                xtype: 'button',
                iconCls: 'icon_create',
                width: 120,
                disabled: true,
                text: i18n.getKey('batch') + i18n.getKey('create'),
            }
        };
        config.gridCfg = {
            store: store,
            editAction: false,
            deleteAction: false,
            columns: [
                {
                    xtype: 'atagcolumn',
                    dataIndex: '_id',
                    text: i18n.getKey('id'),
                    clickHandler: function (value, metaData, record) {
                        var material = record.get('material');
                        var materialId = material._id;
                        var materialClazz = material.clazz;
                        JSOpen({
                            id: 'materialmvtpage',
                            url: path + 'partials/materialmvt/main.html' +
                                '?materialId=' + materialId +
                                '&materialClazz=' + materialClazz +
                                '&_id=' + value +
                                '&designId=' +
                                '&materialPath=',
                            title: i18n.getKey(`MMVT`),
                            refresh: true
                        })

                    }
                },
                {
                    text: i18n.getKey('operation'),
                    sortable: false,
                    width: 105,
                    autoSizeColumn: false,
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        var materialMvtCode = record.get('code');
                        var mmvtId = record.get('_id');
                        var materialPath = record.get('materialPath');
                        var productConfigDesignId = config.designId;
                        var productBomConfigId = config.productBomConfigId;
                        var controller = Ext.create('CGP.materialmvt.controller.Controller', {
                            mvtId: record.get('_id'),
                            mmvtId: record.get('_id'),
                            materialId: record.get('material')._id,
                            materialClazz: record.get('material').materialClazz
                        });
                        return {
                            xtype: 'button',
                            ui: 'default-toolbar-small',
                            text: i18n.getKey('options'),
                            width: '100%',
                            flex: 1,
                            height: 26,
                            menu: [{
                                text: '复制为PMVT',
                                handler: function (btn) {
                                    var win = Ext.create('Ext.window.Window', {
                                        modal: true,
                                        constrain: true,
                                        layout: 'fit',
                                        title: '复制为PMVT',
                                        items: [
                                            {
                                                xtype: 'errorstrickform',
                                                itemId: 'form',
                                                useForEach: true,
                                                isValidForItems: true,
                                                defaults: {
                                                    width: 450,
                                                    margin: '2 25'
                                                },
                                                items: [
                                                    {
                                                        xtype: 'hiddenfield',
                                                        name: 'materialMvtCode',
                                                        itemId: 'materialMvtCode',
                                                        value: materialMvtCode
                                                    },
                                                    {
                                                        xtype: 'hiddenfield',
                                                        name: 'productConfigDesignId',
                                                        itemId: 'productConfigDesignId',
                                                        value: me.designId
                                                    },
                                                    {
                                                        xtype: 'sale_material_path_selector',
                                                        width: 500,
                                                        name: 'materialPath',
                                                        allowBlank: false,
                                                        materialPath: materialPath,
                                                        productBomConfigId: me.productBomConfigId,
                                                        fieldLabel: i18n.getKey('materialPath'),
                                                    },
                                                ]
                                            }
                                        ],
                                        bbar: {
                                            xtype: 'bottomtoolbar',
                                            saveBtnCfg: {
                                                handler: function (btn) {
                                                    var win = btn.ownerCt.ownerCt;
                                                    var form = win.getComponent('form');
                                                    if (form.isValid()) {
                                                        var data = form.getValue();
                                                        var url = adminPath + 'api/materialMvts/generateProductMaterialViewType' +
                                                            '?materialMvtCode=' + data.materialMvtCode +
                                                            '&materialPath=' + data.materialPath +
                                                            '&productConfigDesignId=' + data.productConfigDesignId;
                                                        JSAjaxRequest(url, 'POST', true, null, false, function (require, success, response) {
                                                            if (success) {
                                                                var responseText = Ext.JSON.decode(response.responseText);
                                                                if (responseText.success) {
                                                                    Ext.Msg.confirm('提示', '复制成功！是否跳转查看新PMVT?', function (selector) {
                                                                        if (selector == 'yes') {
                                                                            var pmvtId = responseText.data._id;
                                                                            var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');
                                                                            var productId = builderConfigTab.productId;
                                                                            var bomConfigId = JSGetQueryString('productBomConfigId');
                                                                            builderConfigTab.managerProductMaterialViewType(me.productConfigDesignId, bomConfigId, productId,
                                                                                null, i18n.getKey('productMaterialViewType'), pmvtId);
                                                                        }
                                                                    });
                                                                }
                                                            }
                                                        }, true);
                                                    }
                                                }
                                            }
                                        }
                                    });
                                    win.show();
                                }
                            },
                                {
                                    text: i18n.getKey('manager') + i18n.getKey('template') + i18n.getKey('config'),
                                    handler: function () {
                                        var url = path + "partials/product/productconfig/productdesignconfig/productmaterialviewtype/managematerialviewtypetemplateconfig/main.html" +
                                            "?mvtId=" + record.getId() +
                                            '&mvtType=mmvt';
                                        var title = i18n.getKey('manager') + i18n.getKey('template') + i18n.getKey('config');
                                        controller.addNewTab({
                                            id: 'manageTemplateConfig',
                                            title: title,
                                            url: url,
                                            refresh: true
                                        });
                                    }
                                },
                                {
                                    text: i18n.getKey('pcs') + i18n.getKey('preprocess'),
                                    disabledCls: 'menu-item-display-none',
                                    handler: function () {
                                        var code = record.get('code');
                                        controller.judgeHavePcsConfig(record.getId(), code);

                                    }
                                },
                                {
                                    text: i18n.getKey('delete') + i18n.getKey('pcs') + i18n.getKey('preprocess'),
                                    handler: function () {
                                        var designController = Ext.create('CGP.product.view.productconfig.productdesignconfig.controller.Controller')
                                        var pcsConfig = designController.getPcsConfig(config.productConfigDesignId, record.getId());
                                        if (pcsConfig) {
                                            designController.deletePcsConfig(pcsConfig._id);
                                        } else {
                                            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('当前该配置无关联的PCS预处理'));
                                        }
                                    }
                                },
                                {
                                    text: i18n.getKey('PC预设'),
                                    menu: {
                                        items: [
                                            {
                                                text: i18n.getKey('PCPreSetTheme'),
                                                handler: function () {
                                                    controller.addNewTab({
                                                        id: 'PCPreSetTheme',
                                                        title: i18n.getKey('manager') + '_' + i18n.getKey('PCPreSetTheme'),
                                                        url: path + 'partials/product/productconfig/productdesignconfig/productmaterialviewtype/pcpretheme/main.html' +
                                                            '?mvtId=' + record.getId() +
                                                            '&clazz=com.qpp.cgp.domain.bom.MaterialMvt' +
                                                            '&mvtType=mmvt',
                                                        refresh: true
                                                    });

                                                }
                                            },
                                            {
                                                text: i18n.getKey('PCPreSet'),
                                                handler: function () {
                                                    controller.addNewTab({
                                                        id: 'PCPreSet',
                                                        title: i18n.getKey('manager') + '_' + i18n.getKey('PCPreSet'),
                                                        url: path + 'partials/product/productconfig/productdesignconfig/productmaterialviewtype/pcpreset/main.html' +
                                                            '?mvtId=' + record.getId() +
                                                            '&mvtClazz=com.qpp.cgp.domain.bom.MaterialMvt' +
                                                            '&mvtType=mmvt',
                                                        refresh: true
                                                    });


                                                }
                                            },
                                        ]
                                    }
                                },
                                {
                                    text: i18n.getKey('业务类型-资源库（MVT层）'),
                                    handler: function () {
                                        controller.addNewTab({
                                            id: 'MVTPCResourceLibrary',
                                            title: i18n.getKey('基础PC资源库'),
                                            url: path + 'partials/product/productconfig/productdesignconfig/productmaterialviewtype/pcresource/main.html' +
                                                '?MVTId=' + record.getId() +
                                                '&clazz=com.qpp.cgp.domain.bom.MaterialMvt' +
                                                '&mvtType=mmvt',
                                            refresh: true
                                        });
                                    }
                                },
                                {
                                    text: i18n.getKey('PC视图操作') + `(MMVT)`,
                                    disabledCls: 'menu-item-display-none',
                                    handler: function (btn) {
                                        var relatedId = record.get('_id');
                                        JSOpen({
                                            id: 'pcfilterstrategypage',
                                            url: path + 'partials/pcfilterstrategy/main.html' +
                                                '?relatedId=' + relatedId +
                                                '&type=' + 'MMVT',
                                            title: btn.text,
                                            refresh: true
                                        })
                                    }
                                },
                                {
                                    text: i18n.getKey('随机卡图库验证图层配置') + ` (MMVT)`,
                                    disabledCls: 'menu-item-display-none',
                                    handler: function (btn) {
                                        var recordId = record.get('_id'),
                                            recordCode = record.get('code'),
                                            productConfigDesignId =  record.get('productConfigDesignId'),
                                            builderConfigTab = window.parent.Ext.getCmp('builderConfigTab'),
                                            productId = builderConfigTab.productId,
                                            attributeVersionId = builderConfigTab.productId,
                                            type = 'MMVT';

                                        console.log(builderConfigTab)
                                        JSOpen({
                                            id: 'propertySimplifyConfig',
                                            url: path + 'partials/product/productconfig/productdesignconfig/randomCardVerifyConfig/main.html' +
                                                '?id=' + recordId +
                                                '&code=' + recordCode +
                                                '&type=' + type +
                                                '&productId=' + productId +
                                                '&productConfigDesignId=' + productConfigDesignId +
                                                '&attributeVersionId=' + attributeVersionId,
                                            title: i18n.getKey('随机卡图库验证图层配置') + `(${type})`,
                                            refresh: true
                                        })
                                    }
                                },
                                {
                                    text: i18n.getKey('用户上传定制文档导出配置'),
                                    disabledCls: 'menu-item-display-none',
                                    handler: function (btn) {
                                        var mask = me.setLoading();
                                        var mvt = {
                                            _id: record.get('_id'),
                                            clazz: record.get('clazz'),
                                            name: record.get('name')
                                        }
                                        var userDesignExportConfig = designController.judgeHaveUserDesignExportConfig(mvt, mask);
                                        if (userDesignExportConfig) {
                                            Ext.create('CGP.product.view.productconfig.productdesignconfig.view.UserDesignExportConfig', {
                                                pmvt: mvt,
                                                _id: userDesignExportConfig._id,
                                                designView: userDesignExportConfig.designView,
                                                printType: userDesignExportConfig.printType,
                                                pmvtName: mvt.name
                                            }).show();
                                        }
                                    }
                                },
                                {
                                    text: 'MMVT配置覆写',
                                    menu: [
                                        {
                                            text: '覆写配置启用管理',
                                            handler: function (btn) {
                                                var controller = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.mmvt.controller.Controller');
                                                controller.enableOverrideConfig(productConfigDesignId, mmvtId, materialPath);
                                            }
                                        },
                                        {
                                            text: '覆写模板配置',
                                            handler: function () {
                                                var mmvtController = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.mmvt.controller.Controller');
                                                var configData = mmvtController.getOverRideConfig(productConfigDesignId, mmvtId, materialPath);
                                                var url = path + "partials/product/productconfig/productdesignconfig/productmaterialviewtype/managematerialviewtypetemplateconfig/main.html" +
                                                    "?mvtId=" + record.getId() +
                                                    `&overrideConfigId=${configData._id}` +//覆写配置ID
                                                    '&mvtType=mmvt';
                                                var title = i18n.getKey('覆写') + i18n.getKey('template') + i18n.getKey('config');
                                                controller.addNewTab({
                                                    id: 'manageTemplateConfig_override',
                                                    title: title,
                                                    url: url,
                                                    refresh: true
                                                });
                                            }
                                        },
                                        {
                                            text: '覆写PCS预处理',
                                            handler: function () {
                                                var mmvtController = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.mmvt.controller.Controller');
                                                var configData = mmvtController.getOverRideConfig(productConfigDesignId, mmvtId, materialPath);
                                                controller.judgeHavePcsConfig(record.getId(), materialMvtCode, configData._id);
                                            }
                                        }]
                                }
                            ]
                        };
                    }
                },
                {
                    dataIndex: 'isEffective',
                    text: i18n.getKey('状态'),
                    width: 65,
                    renderer: function (value) {
                        if (value) {
                            return '<font color="green" style="font-weight: bold">生效</font>';
                        } else {
                            return '<font color="red" style="font-weight: bold">失效</font>';
                        }
                    }
                },
                {
                    xtype: 'auto_bread_word_column',
                    dataIndex: 'name',
                    text: i18n.getKey('name'),
                    width: 200
                },
                {
                    xtype: 'auto_bread_word_column',
                    dataIndex: 'displayName',
                    text: i18n.getKey('displayName'),
                    width: 200
                },
                {
                    dataIndex: 'code',
                    text: i18n.getKey('code'),
                    width: 200
                },
                {
                    xtype: 'auto_bread_word_column',
                    dataIndex: 'materialPath',
                    flex: 1,
                    minWidth: 200,
                    text: i18n.getKey('materialPath'),
                },
                {
                    dataIndex: 'sortOrder',
                    width: 75,
                    text: i18n.getKey('sortOrder')
                },
                {
                    dataIndex: 'designMethod',
                    text: i18n.getKey('设计方式'),
                    renderer: function (value, metaData, record) {
                        if (value == 'RANDOM') {
                            return `<font color="red"> 随机卡设计</font>`;
                        } else if (value == 'FIX') {
                            return `<font color="green"> 固定设计</font>`;
                        }
                    }
                },
                {
                    xtype: 'componentcolumn',
                    dataIndex: 'materialViewType',
                    text: i18n.getKey('materialViewType'),
                    flex: 1,
                    minWidth: 200,
                    renderer: function (value, metadata, record) {
                        var name = '';
                        if (!Ext.isEmpty(value['name'])) {
                            name = value['name'];
                        }
                        var description = '';
                        if (!Ext.isEmpty(value['description'])) {
                            description = value['description'];
                        }
                        var mvtId = record.raw.materialViewType._id;
                        return {
                            xtype: 'container',
                            items: [
                                {
                                    xtype: 'displayfield',
                                    value: i18n.getKey('id') + '：' + '<a href="#" class="click-materialViewType">' + '(' + mvtId + ')' + '</a>'
                                        + '<br>' + i18n.getKey('name') + '：' + name
                                        + '<br>' + i18n.getKey('description') + '：' + description,
                                    listeners: {
                                        render: function (display) {
                                            var a = display.el.dom.getElementsByClassName('click-materialViewType')[0]; //获取到该html元素下的a元素
                                            var ela = Ext.fly(a); //获取到a元素的element封装对象
                                            ela.on("click", function (event) {
                                                JSOpen({
                                                    id: 'materialviewtypepage',
                                                    url: path + 'partials/materialviewtype/main.html?materialViewTypeId=' + mvtId,
                                                    title: i18n.getKey('materialViewType'),
                                                    refresh: true
                                                })
                                            }, false);
                                        }
                                    }
                                },
                            ]
                        }
                    }
                },
                {
                    xtype: 'componentcolumn',
                    text: i18n.getKey('覆写配置'),
                    flex: 1,
                    hidden: true,
                    minWidth: 200,
                    renderer: function (value, metadata, record) {
                        var productConfigDesignId = config.designId;
                        var mmvtId = record.get('_id');
                        var materialPath = record.get('materialPath');
                        return {
                            xtype: 'fieldcontainer',
                            height: 60,
                            items: [],
                            layout: {
                                type: 'vbox',
                                align: 'center',
                                pack: 'center'
                            },
                            listeners: {
                                afterrender: function () {
                                    var me = this;
                                    me.el.mask('加载中..');
                                    setTimeout(function () {
                                        var controller = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.mmvt.controller.Controller');
                                        var result = controller.getConfig(productConfigDesignId, mmvtId, materialPath);
                                        if (result) {
                                            var str = '<font color="red">禁用</font>';
                                            if (Ext.Array.contains(result.overrideConfigKeys, 'PMVTTemplateConfig')) {
                                                str = '<font color="green">启用</font>';
                                            }
                                            var str2 = '<font color="red">禁用</font>';
                                            if (Ext.Array.contains(result.overrideConfigKeys, 'PCSProcessConfig')) {
                                                str2 = '<font color="green">启用</font>';
                                            }
                                            me.add([{
                                                xtype: 'displayfield',
                                                fieldLabel: '覆写模板配置',
                                                itemId: 'PMVTTemplateConfig',
                                                value: str
                                            }, {
                                                xtype: 'displayfield',
                                                fieldLabel: '覆写PCS预处理',
                                                itemId: 'PCSProcessConfig',
                                                value: str2
                                            }]);
                                        } else {
                                            me.add([{
                                                xtype: 'displayfield',
                                                value: '<font style="font-weight: bold">无</font>'
                                            }]);
                                        }
                                        me.el.unmask();
                                    }, 100)
                                }
                            }
                        }
                    }
                }
            ]
        };
        config.filterCfg = {
            height: 150,
            //变成本地过滤
            searchActionHandler: function (btn) {
                var me = this;
                var filter = me.ownerCt.ownerCt;
                var gridpanel = filter.ownerCt;
                gridpanel.grid.store.load();
            },
            defaults: {
                width: 280
            },
            items: [
                {
                    name: '_id',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('id'),
                    itemId: '_id',
                    value: config._id || null,
                    isLike: false
                },
                {
                    name: 'name',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('name'),
                    itemId: 'name'
                },
                {
                    name: 'code',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('code'),
                    itemId: 'code',
                    vtype: 'code',
                    value: JSGetQueryString('code')
                },
                {
                    name: 'materialPath',
                    xtype: 'hiddenfield',
                    itemId: 'materialPath',
                    isLike: false,
                    value: config.materialId
                },
            ]
        };
        me.callParent(arguments);
    },
    initComponent: function () {
        var me = this;
        me.callParent();
    },
    refreshData: function (data) {
        var me = this;
        var store = me.down('grid').getStore();
        var valueArr = data.getPath('id').split("/");
        valueArr.splice(0, 1);
        var materialPath = valueArr.join(',');
        me.materialPath = materialPath;
        store.proxy.url = adminPath + `api/materialMvts/productConfigDesign/${me.designId}/all?materialPath=` + me.materialPath;
        store.loadPage(1);
    }
})
