/**
 * Created by nan on 2020/3/26.
 */
Ext.Loader.syncRequire([
    'CGP.common.ModifyTipInfo.DiyRowColumn'
])
Ext.define("CGP.product.view.productconfig.productdesignconfig.view.material_design_attribute_mapping.view.SpuAttributeMappingCenterGrid", {
    extend: 'Ext.grid.Panel',
    itemId: 'bomItemGrid',
    value: null,//初始的数据集
    skuAttribute: null,
    viewConfig: {
        markDirty: false//标识修改的字段
    },
    attributePath: null,//属性路径
    deleteSrc: path + 'ClientLibs/extjs/resources/themes/images/shared/fam/remove.png',
    addImgUrl: path + 'ClientLibs/extjs/resources/themes/images/shared/fam/add.png',
    switchUrl: path + 'ClientLibs/extjs/resources/themes/images/ux/switchType.png',
    setReadOnly: function (isReadOnly) {
        var me = this;
        me.isReadOnly = isReadOnly;
        var toolbar = me.getDockedItems('toolbar[dock="top"]')[0];
        var actionColumn = me.headerCt.getGridColumns()[0];
        if (me.rendered == true) {
            toolbar.items.items[0].setDisabled(isReadOnly);
            toolbar.items.items[1].setDisabled(isReadOnly);
            if (isReadOnly) {
                actionColumn.hide();
            } else {
                actionColumn.show();
            }
        } else {
            me.on('afterrender', function () {

                toolbar.items.items[1].setDisabled(isReadOnly);
                toolbar.items.items[0].setDisabled(isReadOnly);
            }, this, {
                single: true
            })
        }
    },
    refreshData: function (data) {
        var me = this;
        var spuDefaultValue = me.down('[itemId=spuDefaultValue]');
        me.attributePath = data?.path;
        spuDefaultValue?.setValue(data?.value ? `属性默认值:${data?.value}` : '');
        if (data) {
            me.skuAttribute = data;
            me.setReadOnly(false);
            console.log(data);
            me.store.proxy.data = data.spuRtObjectMappingDTOConfig;
            me.store.load();
        } else {
            me.setReadOnly(true);
            me.store.proxy.data = [];
            me.store.load();
        }
    },
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.material_design_attribute_mapping.controller.Controller');
        me.store = Ext.create('Ext.data.Store', {
            proxy: {
                type: 'memory'
            },
            fields: [
                {
                    name: 'condition',
                    type: 'object'
                },
                {
                    name: 'outputValue',
                    type: 'object'
                },
                {
                    name: 'description',
                    type: 'string'
                },
                {
                    name: 'clazz',
                    type: 'string',
                    convert: function () {
                        return 'com.qpp.cgp.domain.product.config.material.mapping2dto.MappingRule'
                    }
                }
            ],
            data: []
        });
        me.tbar = {
            hidden: me.isReadOnly,
            items: [
                {
                    text: i18n.getKey('add'),
                    iconCls: 'icon_create',
                    handler: function (btn) {
                        var grid = btn.ownerCt.ownerCt;
                        for (var i = 0; i < grid.store.getCount(); i++) {
                            var record = grid.store.getAt(i);
                            var condition = record.get('condition');
                            if (Ext.isEmpty(condition)) {
                                Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('已有无条件执行的配置，无需添加其他配置'));
                                return;
                            }
                        }
                        var win = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.material_design_attribute_mapping.view.EditSpuAttributeMappingWindow', {
                            createOrEdit: 'create',
                            outGrid: grid,
                            skuAttribute: grid.skuAttribute,
                        });
                        win.show();
                    }
                },
                {
                    xtype: 'button',
                    text: '<font color="red">' + i18n.getKey('测试运行') + '</font>',
                    iconCls: 'icon_test',
                    width: 120,
                    handler: function (btn) {
                        var ruleGrid = btn.ownerCt.ownerCt;
                        if (ruleGrid.store.getCount() > 0) {
                            var controller = me.controller = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.material_design_attribute_mapping.controller.Controller');
                            var spuRtObjectMappingDTOConfig = ruleGrid.skuAttribute.spuRtObjectMappingDTOConfig;
                            var condition = controller.buildMaterialAttrMappingConfigs([{
                                clazz: "com.qpp.cgp.domain.product.config.material.mapping2dto.SpuRtObjectMappingDTOConfig",
                                mappingRules: spuRtObjectMappingDTOConfig,
                                spuAttributePath: ruleGrid.attributePath
                            }]);
                            var expression = condition[0].value.expression;
                            JSValidValueEx(expression, {});
                        }
                    }
                },
                {
                    xtype: 'displayfield',
                    itemId: 'spuDefaultValue',
                    fieldStyle: {
                        color: 'red',
                        fontWeight: 'bold'
                    }
                }
            ]
        };
        me.columns = [
            {
                xtype: 'diy_row_column',
                tdCls: 'vertical-middle',
                width: 60,
                showModifyTag: function (data) {
                    var me = this;
                    if (Ext.isObject(data)) {

                    } else {
                        me.addModifyTag(data);
                    }
                },
            },
            {
                xtype: 'actioncolumn',
                itemId: 'actioncolumn',
                width: 60,
                hidden: me.isReadOnly,
                sortable: false,
                tdCls: 'vertical-middle',
                resizable: false,
                menuDisabled: true,
                items: [
                    {
                        iconCls: 'icon_edit icon_margin',
                        itemId: 'actionedit',
                        tooltip: 'Edit',
                        isDisabled: function (view, rowIndex, colIndex, item, record) {
                            var grid = view.ownerCt;
                            return grid.isReadOnly;
                        },
                        handler: function (view, rowIndex, colIndex, icon, event, record) {
                            var grid = view.ownerCt;
                            var win = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.material_design_attribute_mapping.view.EditSpuAttributeMappingWindow', {
                                createOrEdit: 'edit',
                                outGrid: grid,
                                skuAttribute: grid.skuAttribute,
                                record: record
                            });
                            win.show();

                            //
                            //获取到对应的配置
                            var allModifyInfo = grid.query('[xtype=diy_row_column]')[0].modifyInfo || {};
                            var currentModifyInfo = allModifyInfo[win.record.index]?.raw;
                            setTimeout(function () {
                                win.query().map(function (params) {
                                    var item = params;
                                    if (item.showModifyTag) {
                                        item.showModifyTag(currentModifyInfo);
                                    }
                                });
                            }, 250);
                        }
                    },
                    {
                        iconCls: 'icon_remove icon_margin',
                        itemId: 'actionremove',
                        tooltip: 'Remove',
                        isDisabled: function (view, rowIndex, colIndex, item, record) {
                            var grid = view.ownerCt;
                            return grid.isReadOnly;
                        },
                        handler: function (view, rowIndex, colIndex, icon, event, record) {
                            var grid = view.ownerCt;
                            grid.store.proxy.data.splice(record.index, 1);
                            grid.store.load();
                            //触发修改事件
                            var centerContainer = Ext.getCmp('productMaterialMappingV3_CenterContainer');
                            if (centerContainer) {
                                centerContainer.fireEvent('dirty');
                            }
                        }
                    }
                ]
            },
            {
                text: i18n.getKey('condition'),
                dataIndex: 'condition',
                tdCls: 'vertical-middle',
                itemId: 'condition',
                width: 150,
                xtype: 'componentcolumn',
                renderer: function (value, metadata, record, rowIndex, colIndex, store, gridView) {
                    if (value && value.conditionType == 'else') {
                        return {
                            xtype: 'displayfield',
                            value: '<font color="red">其他条件都不成立时执行</font>'
                        };
                    } else if (value && (value.operation.operations.length > 0 || value.conditionType == 'custom')) {
                        return {
                            xtype: 'displayfield',
                            value: '<a href="#")>查看执行条件</a>',
                            listeners: {
                                render: function (display) {
                                    var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                    var ela = Ext.fly(a); //获取到a元素的element封装对象
                                    ela.on("click", function () {
                                        controller.checkCondition(value);
                                    });
                                }
                            }
                        };
                    } else {
                        return {
                            xtype: 'displayfield',
                            value: '<font color="green">无条件执行</font>'
                        };
                    }
                }
            },
            {
                text: i18n.getKey('description'),
                dataIndex: 'description',
                tdCls: 'vertical-middle',
                itemId: 'description',
                width: 250
            },
            {
                text: i18n.getKey('物料Spu属性值'),
                dataIndex: 'outputValue',
                tdCls: 'vertical-middle',
                itemId: 'outputValue',
                flex: 1,
                renderer: function (value, mateData, record) {
                    return value.value || value.calculationExpression;
                }
            }
        ];
        me.callParent();
    }
})
