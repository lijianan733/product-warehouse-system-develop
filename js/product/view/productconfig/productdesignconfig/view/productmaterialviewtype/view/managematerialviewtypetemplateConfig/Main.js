/**
 * Created by nan on 2020/2/19.
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.view.managematerialviewtypetemplateConfig.store.TemplateConfigStore',
    'CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.view.managematerialviewtypetemplateConfig.model.TemplateConfigModel',
    'CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.view.managematerialviewtypetemplateConfig.view.EditTemplateConfigWindow',
    'CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.model.ProductMaterialViewTypeVersionFiveModel',
    'CGP.product.view.productconfig.productdesignconfig.view.simplifybomconfig.model.SimplifySBOMMaterialViewType',
    'CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.view.managematerialviewtypetemplateConfig.controller.Controller',
    'CGP.materialmvt.model.MaterialMVTModel',
    'CGP.materialmvt.view.EnableOverRideCfgBtn'
])
Ext.onReady(function () {
    // 用于下面的资源
    // 初始化资源
    // 创建一个GridPage控件
    var productMaterialViewTypeId = JSGetQueryString('mvtId');
    var overrideConfigId = JSGetQueryString('overrideConfigId');
    var mvtType = JSGetQueryString('mvtType') || 'pmvt';
    var includeIds = [];
    var mvtData = '';//获取到对应的mvt数据
    var hadFileType = [];//记录已经包含的文件类型
    var controller = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.view.managematerialviewtypetemplateConfig.controller.Controller');
    if (mvtType == 'pmvt') {
        CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.model.ProductMaterialViewTypeVersionFiveModel.load(productMaterialViewTypeId, {
            scope: this,
            success: function (record) {
                mvtData = record.raw;
            }
        })
    } else if (mvtType == 'smvt') {
        CGP.product.view.productconfig.productdesignconfig.view.simplifybomconfig.model.SimplifySBOMMaterialViewType.load(productMaterialViewTypeId, {
            scope: this,
            success: function (record) {
                mvtData = record.raw
            }
        })
    } else if (mvtType == 'mmvt') {
        CGP.materialmvt.model.MaterialMVTModel.load(productMaterialViewTypeId, {
            scope: this,
            success: function (record) {
                mvtData = record.raw
            }
        })
    }
    var url = adminPath + 'api/templateConfigController/findByMVT/' + productMaterialViewTypeId;
    JSAjaxRequest(url, 'GET', false, null, false, function (require, success, response) {
        if (success) {
            var responseMessage = Ext.JSON.decode(response.responseText);
            if (responseMessage.success) {
                for (var i = 0; i < responseMessage.data.length; i++) {
                    includeIds.push(responseMessage.data[i]._id);
                }
            }
        }
    });
    //如果有覆写配置id，则通过覆写配置id来取数据,
    if (overrideConfigId) {
        var store = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.view.managematerialviewtypetemplateConfig.store.TemplateConfigStore', {
            params: {
                filter: Ext.JSON.encode([{
                    name: 'materialMvOverrideConfig._id',
                    type: 'number',
                    value: Number(overrideConfigId)
                }])
            },
            groupField: 'groupId',
        });
    } else {
        //通过mvt的productMaterialViewTemplateConfigIds字段保存的数据进行获取
        var store = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.view.managematerialviewtypetemplateConfig.store.TemplateConfigStore', {
            params: {
                filter: Ext.JSON.encode([{
                    name: 'includeIds',
                    type: 'string',
                    value: '[' + includeIds.toString() + ']'
                }])
            },
            groupField: 'groupId',
        });
    }
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('templateConfig'),
        block: 'templateConfig',
        // 编辑页面
        tbarCfg: {
            btnCreate: {
                xtype: 'splitbutton',
                text: i18n.getKey('add'),
                width: 100,
                menu: [
                    {
                        text: '普通配置',
                        handler: function () {
                            var grid = this.ownerCt.ownerButton.ownerCt.ownerCt;
                            controller.showBaseConfigWindow(grid, mvtData);
                        }
                    },
                    {
                        text: '可变尺寸模板配置',
                        handler: function () {
                            var grid = this.ownerCt.ownerButton.ownerCt.ownerCt;
                            var mvtType = JSGetQueryString('mvtType')
                            Ext.create('CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.view.managematerialviewtypetemplateConfig.view.EditTemplateConfigWindow', {
                                lastWin: this,
                                createOrEdit: 'create',
                                mvtData: mvtData,
                                grid: grid,
                                mvtType: mvtType
                            }).show(null, function () {
                                    var win = this;
                                    var data = {
                                        "clazz": "com.qpp.cgp.domain.preprocess.template.DynamicSizeProductMaterialViewTypeTemplateConfig",
                                        "fileType": "PDF",
                                        "fileName": "${date}_length_${sku133720}_width_${sku133721}_height_${sku133722}_magnetic_box_cover",
                                        "isCheck": false,
                                        "standard": "Magnetic_Book_Box_Cover",
                                        "palettes": [
                                            "All"
                                        ],
                                        "isExclude": false,
                                        "dpi": 72,
                                        "variables": {
                                            "H": {
                                                "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                                                "expression": {
                                                    "clazz": "com.qpp.cgp.expression.Expression",
                                                    "expression": "function expression(args){ return args.context.pcsContext['133722']}",
                                                    "expressionEngine": "JavaScript",
                                                    "resultType": "Number",
                                                    "multilingualKey": "com.qpp.cgp.expression.Expression"
                                                },
                                                "type": "Number",
                                                "multilingualKey": "com.qpp.cgp.value.ExpressionValueEx"
                                            },
                                            "L": {
                                                "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                                                "expression": {
                                                    "clazz": "com.qpp.cgp.expression.Expression",
                                                    "expression": "function expression(args){ return args.context.pcsContext['133720']}",
                                                    "expressionEngine": "JavaScript",
                                                    "resultType": "Number",
                                                    "multilingualKey": "com.qpp.cgp.expression.Expression"
                                                },
                                                "type": "Number",
                                                "multilingualKey": "com.qpp.cgp.value.ExpressionValueEx"
                                            },
                                            "W": {
                                                "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                                                "expression": {
                                                    "clazz": "com.qpp.cgp.expression.Expression",
                                                    "expression": "function expression(args){ return args.context.pcsContext['133721']}",
                                                    "expressionEngine": "JavaScript",
                                                    "resultType": "Number",
                                                    "multilingualKey": "com.qpp.cgp.expression.Expression"
                                                },
                                                "type": "Number",
                                                "multilingualKey": "com.qpp.cgp.value.ExpressionValueEx"
                                            }
                                        },
                                        "optionProjections": []
                                    };
                                    win.setValue(data);
                                    win.center();
                                }
                            );
                        }
                    }
                ],
                handler: function (view) {
                    var grid = view.ownerCt.ownerCt;
                    controller.showBaseConfigWindow(grid, mvtData);
                }
            },
            btnDelete: {
                hidden: true,
                text: i18n.getKey('delete'),
                handler: function (view, rowIndex, colIndex) {
                    var grid = view.ownerCt.ownerCt;
                    var selected = grid.getSelectionModel().getSelection();
                    var removeIds = [];
                    for (var i = 0; i < selected.length; i++) {
                        removeIds.push(selected[i].getId());
                    }
                    if (removeIds.length > 0) {
                        Ext.MessageBox.confirm(i18n.getKey('confirm'), i18n.getKey('deleteConfirm'), function (btn) {
                            if (btn == 'yes') {
                                if (JSGetQueryString('overrideConfigId')) {
                                    controller.deleteTemplateConfigV2(removeIds, grid);
                                } else {
                                    controller.deleteTemplateConfig(removeIds, mvtData, grid);
                                }
                            }
                        })
                    }
                }
            },
            btnHelp: {
                handler: function (view, rowIndex, colIndex) {
                    Ext.MessageBox.alert(i18n.getKey('prompt'), i18n.getKey('同一分组Id中,3种文件类型的配置都至多存在一个'));
                }
            },
            /*            btnConfig: {
                            xtype: 'enable_override_cfg_btn',
                            disabled: false,
                            handler: function () {
                                var me = this;

                            },
                        },*/
            hiddenButtons: [],//按钮的名称
            disabledButtons: []//按钮的名称
        },
        gridCfg: {
            // store是指store.js
            store: store,
            frame: false,
            hadFileType: hadFileType,
            columnDefaults: {
                autoSizeColumn: true,
                tdCls: 'vertical-middle'
            },
            features: [
                {
                    ftype: 'grouping',
                    groupHeaderTpl: i18n.getKey('groupId') + ': {name}', //print the number of items in the group
                }
            ],
            editActionHandler: function (gridview, rowIndex, colIndex, view, event, record, dom) {//编辑按钮的操作
                controller.showBaseConfigWindow(gridview.ownerCt, mvtData, record)
            },
            deleteActionHandler: function (gridview, rowIndex, colIndex, view, event, record, dom) {
                Ext.MessageBox.confirm(i18n.getKey('confirm'), i18n.getKey('deleteConfirm'), function (btn) {
                    if (btn == 'yes') {
                        var removeId = record.getId();
                        if (JSGetQueryString('overrideConfigId')) {
                            controller.deleteTemplateConfigV2(removeId, gridview.ownerCt);
                        } else {
                            controller.deleteTemplateConfig([removeId], mvtData, gridview.ownerCt);
                        }
                    }
                })
            },
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    itemId: '_id'
                }, {
                    text: i18n.getKey('file') + i18n.getKey('type'),
                    dataIndex: 'fileType',
                    itemId: 'fileType',
                }, {
                    xtype:'auto_bread_word_column',
                    text: i18n.getKey('fileName'),
                    dataIndex: 'fileName',
                    itemId: 'fileName',
                    width: 250,
                    renderer: function (value, metaData, record) {
                        if (record.get('clazz') == 'com.qpp.cgp.domain.preprocess.template.PropertyCalculateProductMaterialViewTypeTemplateConfig') {
                            return '<font color="red">根据条件运行有不同文件名</font>'
                        } else {
                            return value;
                        }
                    }
                },/* {
                text: i18n.getKey('isCheck'),
                dataIndex: 'isCheck',
                itemId: 'isCheck'
            },*/ {
                    text: i18n.getKey('type'),
                    dataIndex: 'clazz',
                    flex: 1,
                    itemId: 'clazz',
                    renderer: function (value) {
                        var result = '';
                        if (value == 'com.qpp.cgp.domain.preprocess.template.PreprocessTemplateConfig') {
                            result = '预处理模板';
                        } else if (value == 'com.qpp.cgp.domain.preprocess.template.StaticProductMaterialViewTypeTemplateConfig') {
                            result = '静态尺寸模板';
                        } else if (value == 'com.qpp.cgp.domain.preprocess.template.DynamicSizeProductMaterialViewTypeTemplateConfig') {
                            result = '可变尺寸模板';
                        } else if (value == 'com.qpp.cgp.domain.preprocess.template.PropertyCalculateProductMaterialViewTypeTemplateConfig') {
                            result = '动态尺寸模板';
                        }
                        return result;
                    }
                }]
        },
        // 查询输入框
        filterCfg: {
            hidden: true
        },
        listeners: {
            afterrender: function () {
                var page = this;
                if (mvtData.mvtClazz == 'com.qpp.cgp.domain.bom.ProductMaterialViewType') {
                    var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');
                    var productId = builderConfigTab.productId;
                    var isLock = JSCheckProductIsLock(productId);
                    if (isLock) {
                        JSLockConfig(page);
                    }
                }
            }
        }
    });
});
