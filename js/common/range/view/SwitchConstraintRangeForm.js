/**
 * @Description:
 * @author nan
 * @date 2024/10/26
 */
Ext.Loader.syncRequire([
    'CGP.common.range.view.CompositeRangeFieldContainer',
    'CGP.common.range.view.SimpleConstraintRangeForm',
    'CGP.common.range.view.RangeComboField',
    'CGP.common.range.view.SuperRangeForm'
])
Ext.define('CGP.common.range.view.SwitchConstraintRangeForm', {
    extend: 'CGP.common.range.view.SuperRangeForm',
    alias: 'widget.switch_constraint_range_form',

    initComponent: function () {
        var me = this;
        var contentAttributeStore = me.contentAttributeStore;
        var skuAttribute = me.skuAttribute;
        me.items = [
            {
                xtype: 'hiddenfield',
                name: 'clazz',
                itemId: 'clazz',
                value: 'SwitchConstraintRange'
            },
            {
                xtype: 'checkbox',
                fieldLabel: '是否取反',
                name: 'isInclude',
                itemId: 'isInclude',
                width: 450,
                tipInfo: '勾选代表使用当前区间范围外的数据,不勾选表示当前区间范围内数据',
                diyGetValue: function () {
                    return !this.getValue();
                },
                diySetValue: function (data) {
                    if (Ext.isEmpty(data)) {
                        this.setValue(false);
                    } else {
                        this.setValue(!data);
                    }
                }
            },
            {
                xtype: 'conditionfieldv3',
                name: 'executeCondition',
                itemId: 'executeCondition',
                fieldLabel: '条件',
                width: 450,
                allowBlank: true,
                contentAttributeStore: contentAttributeStore
            },
            {
                xtype: 'textarea',
                name: 'description',
                itemId: 'description',
                fieldLabel: '描述'
            },
            {
                xtype: 'expression_textarea',
                collapsible: true,
                width: '100%',
                height: 150,
                header: false,
                region: 'south',
                name: 'expression',
                itemId: 'expression',
                split: true,
                hideCollapseTool: false,
                contentAttributeStore: contentAttributeStore,
                fieldLabel: 'Switch表达式',
                tipInfo: '该表达式的计算结果为switch case结构中的Switch结构的值,该值会和case列表中每个case的表达式计算结果比较，如果两个值相等，就使用对应case中的范围',
            },
            {
                xtype: 'splitbar',
                items: [
                    {
                        xtype: 'displayfield',
                        value: '<font color="green" style="font-weight: bold">case列表</font>'
                    },
                ]
            },
            {
                xtype: 'panel',
                itemId: 'caseGrid',
                name: 'caseGrid',
                bodyStyle: {
                    borderColor: 'silver',
                },
                height: '100%',
                flex: 1,
                autoScroll: true,
                header: {
                    hidden: true,
                },
                defaults: {
                    margin: '5 25'
                },
                layout: 'column',
                addFieldSet: function (data) {
                    var me = this;
                    var raw = data;
                    var com = {
                        xtype: 'uxfieldset',
                        collapsible: true,
                        layout: 'fit',
                        defaults: {
                            width: 650,
                            margin: '0 25 5 25'
                        },
                        title: 'case_' + me.items.getCount(),
                        legendItemConfig: {
                            deleteBtn: {
                                hidden: false,
                                disabled: false,
                            }
                        },
                        items: [
                            {
                                xtype: 'expression_textarea',
                                height: 150,
                                name: 'casePredicate',
                                itemId: 'casePredicate',
                                header: false,
                                hideCollapseTool: false,
                                labelAlign: 'left',
                                fieldLabel: 'case',
                                allowBlank: false,
                                listeners: {
                                    afterrender: function () {
                                        var me = this;
                                        if (!Ext.isEmpty(raw?.casePredicate)) {
                                            me.diySetValue(raw?.casePredicate)
                                        }
                                    }
                                }
                            },
                            {
                                xtype: 'range_combo_field',
                                fieldLabel: '范围',
                                allowBlank: false,
                                name: 'range',
                                itemId: 'range',
                                skuAttribute: skuAttribute,
                                contentAttributeStore: contentAttributeStore,
                                listeners: {
                                    afterrender: function () {
                                        var me = this;
                                        if (!Ext.isEmpty(raw?.range)) {
                                            me.setValue(raw?.range)
                                        }
                                    }
                                }
                            }
                        ]
                    };
                    me.add(com);
                },
                tbar: {
                    xtype: 'uxstandardtoolbar',
                    hiddenButtons: ['read', 'clear', 'delete', 'config', 'help', 'export', 'import'],
                    btnCreate: {
                        handler: function (btn) {
                            var panel = btn.ownerCt.ownerCt;
                            panel.addFieldSet();
                        }
                    }
                },
                items: [],
                diyGetValue: function () {
                    var me = this;
                    var result = [];
                    me.items.items.map(function (item) {
                        var data = '';
                        data = item.getValue();
                        console.log(data);
                        result.push(data);
                    });
                    return result;
                },
                diySetValue: function (data) {
                    var me = this;
                    me.suspendLayouts();
                    me.removeAll();
                    data?.map(function (item) {
                        me.addFieldSet(item)
                    });
                    me.resumeLayouts();
                    me.doLayout();

                },
                isValid: function () {
                    var me = this;
                    var isValid = true;
                    me.errors = '';
                    if (me.items.items.length == 0) {
                        me.errors = '该配置不允许为空';
                        isValid = false;
                        return isValid;
                    } else {
                        var store = me.store;
                        me.items.items.map(function (item) {
                            var data = '';
                            if (item.isValid() == false) {
                                isValid == false;
                            }
                        });
                        return isValid;
                    }
                },
                getErrors: function () {
                    return '该配置必须完备';
                },
                getFieldLabel: function () {
                    return 'case列表';
                },
                getName: function () {
                    return this.name;
                },
            }
        ];
        me.callParent()
    },

})