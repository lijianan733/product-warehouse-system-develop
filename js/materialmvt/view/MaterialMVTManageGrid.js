/**
 * @Description:
 * @author nan
 * @date 2024/2/26
 */
Ext.Loader.syncRequire([
    'CGP.dyparams.view.SetArgumentBtn',
    'CGP.materialmvt.view.BatchCreateMMVTWin',
])
Ext.define('CGP.materialmvt.view.MaterialMVTManageGrid', {
    extend: 'CGP.common.commoncomp.ManageGrid',
    alias: 'widget.materialmvt_managegrid',
    i18nblock: i18n.getKey('materialmvt'),
    block: 'materialmvt',
    editPage: 'edit.html',
    materialId: null,
    materialClazz: null,
    materialPath: null,
    constructor: function (config) {
        var me = this;
        var store = Ext.create('CGP.materialmvt.store.MaterialMVTStore', {});
        var designController = Ext.create('CGP.product.view.productconfig.productdesignconfig.controller.Controller')
        config.tbarCfg = {
            btnCreate: {
                xtype: 'button',
                handler: function (btn) {
                    JSOpen({
                        id: 'materialmvtedit',
                        url: path + `partials/materialmvt/edit.html` +
                            '?materialClazz=' + config.materialClazz +
                            '&materialId=' + config.materialId,
                        title: i18n.getKey('create') + '_' + i18n.getKey('MMVT'),
                        refresh: true
                    })
                }
            },
            btnDelete: {
                xtype: 'button',
                iconCls: 'icon_create',
                width: 120,
                text: i18n.getKey('batch') + i18n.getKey('create'),
                handler: function (btn) {
                    var grid = btn.ownerCt.ownerCt;
                    var win = Ext.create('CGP.materialmvt.view.BatchCreateMMVTWin', {
                        outGrid: grid,
                        materialId: config.materialId,
                        materialClazz: config.materialClazz
                    });
                    win.show();
                }
            }
        };
        config.gridCfg = {
            store: store,
            editActionHandler: function (gridview, rowIndex, colIndex, view, event, record, dom) {//编辑按钮的操作
                JSOpen({
                    id: 'materialmvtedit',
                    url: path + `partials/materialmvt/edit.html` +
                        '?id=' + record.get('_id') +
                        '&materialClazz=' + config.materialClazz +
                        '&materialId=' + config.materialId,
                    title: i18n.getKey('MMVT') + `(${record.get('_id')})`,
                    refresh: true
                });
            },
            columns: [
                {
                    xtype: 'componentcolumn',
                    text: i18n.getKey('operation'),
                    sortable: false,
                    width: 105,
                    renderer: function (value, metadata, record) {
                        var controller = Ext.create('CGP.materialmvt.controller.Controller', {
                            mvtId: record.get('_id'),
                            mmvtId: record.get('_id'),
                            materialId: config.materialId,
                            materialClazz: config.materialClazz
                        });
                        return {
                            xtype: 'button',
                            ui: 'default-toolbar-small',
                            text: i18n.getKey('options'),
                            width: '100%',
                            flex: 1,
                            height: 26,
                            menu: [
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
                                        /*var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');//最外面的tabs
                                        builderConfigTab.addNewTab({
                                            id: 'MVTPCResourceLibrary',
                                            url: path + 'partials/product/productconfig/productdesignconfig/productmaterialviewtype/pcresource/main.html' +
                                                '?MVTId=' + record.getId() +
                                                '&clazz=com.qpp.cgp.domain.bom.MaterialMvt',
                                            title: i18n.getKey('基础PC资源库'),
                                            refresh: true
                                        });*/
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
                                }
                            ]
                        };
                    }
                },
                {
                    dataIndex: '_id',
                    text: i18n.getKey('id'),
                },
                {
                    dataIndex: 'name',
                    text: i18n.getKey('name'),
                    flex: 1
                },
                {
                    dataIndex: 'displayName',
                    text: i18n.getKey('displayName'),
                    flex: 1
                },
                {
                    dataIndex: 'code',
                    text: i18n.getKey('code'),
                    flex: 1
                },
                {
                    dataIndex: 'sortOrder',
                    text: i18n.getKey('sortOrder')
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
                        var result = i18n.getKey('id') + '：' + '(' + value['_id'] + ')' + '<br>' + i18n.getKey('name') + '：' + name + '<br>'
                            + i18n.getKey('description') + '：' + description;
                        metadata.tdAttr = 'data-qtip="' + result + '"';
                        var mvtId = record.raw.materialViewType._id;
                        var mvtTemplateId = record?.raw?.materialViewTypeTemplate?._id;
                        return {
                            xtype: 'container',
                            items: [
                                {
                                    xtype: 'displayfield',
                                    value: i18n.getKey('id') + '：' + '<a href="#" class="click-materialViewType">' + '(' + mvtId + ')' + '</a>'
                                        + (mvtTemplateId ? ('<br>' + i18n.getKey('模板') + '：' + '<a href="#" class="click-materialViewType2">' + '(' + mvtTemplateId + ')' + '</a>') : '')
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
                                            var a2 = display.el.dom.getElementsByClassName('click-materialViewType2')[0]; //获取到该html元素下的a元素
                                            if (a2) {
                                                var ela2 = Ext.fly(a2); //获取到a元素的element封装对象
                                                ela2.on("click", function (event) {
                                                    JSOpen({
                                                        id: 'materialviewtypepage',
                                                        url: path + 'partials/materialviewtype/main.html?materialViewTypeId=' + mvtTemplateId,
                                                        title: i18n.getKey('materialViewType'),
                                                        refresh: true
                                                    })
                                                }, false);
                                            }
                                        }
                                    }
                                },
                            ]
                        }
                    }
                },
                {
                    dataIndex: 'designMethod',
                    text: i18n.getKey('设计方式'),
                    flex: 1,
                    renderer: function (value, metaData, record) {
                        if (value == 'RANDOM') {
                            return `<font color="red"> 随机卡设计</font>`;
                        } else if (value == 'FIX') {
                            return `<font color="green"> 固定设计</font>`;
                        }
                    }
                }
            ]
        };
        config.filterCfg = {
            height: 150,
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
                    name: 'material._id',
                    xtype: 'hiddenfield',
                    itemId: 'material._id',
                    value: config.materialId
                },
            ]
        };
        me.callParent(arguments);
    },
    initComponent: function () {
        var me = this;
        me.callParent();
    }
})
