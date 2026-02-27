/**
 * @Description:
 * @author nan
 * @date 2024/10/26
 */

Ext.Loader.syncRequire([
    'CGP.common.range.view.SuperRangeForm'
])
Ext.define('CGP.common.range.view.CompositeConstraintRangeForm', {
    extend: 'CGP.common.range.view.SuperRangeForm',
    alias: 'widget.composite_constraint_range_form',
    initComponent: function () {
        var me = this;
        var contentAttributeStore = me.contentAttributeStore;
        var skuAttribute = me.skuAttribute;
        me.items = [
            {
                xtype: 'hiddenfield',
                name: 'clazz',
                itemId: 'clazz',
                value: 'CompositeConstraintRange'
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
                xtype: 'checkbox',
                fieldLabel: 'isBreak',
                name: 'isBreak',
                itemId: 'isBreak',
                width: 450,
            },
            {
                xtype: 'conditionfieldv3',
                name: 'executeCondition',
                itemId: 'executeCondition',
                width: 450,
                fieldLabel: '条件',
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
                xtype: 'splitbar',
                items: [
                    {
                        xtype: 'displayfield',
                        value: '<font color="green" style="font-weight: bold">子范围列表</font>'
                    },
                ]
            },
            {
                xtype: 'panel',
                name: 'ranges',
                bodyStyle: {
                    borderColor: 'silver',
                },
                defaults: {
                    margin: '5 25'
                },
                layout: 'column',
                itemId: 'ranges',
                hasPagingBar: false,
                height: '100%',
                flex: 1,
                autoScroll: true,
                header: {
                    hidden: true,
                },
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
                                        if (!Ext.isEmpty(raw)) {
                                            me.setValue(raw)
                                        }
                                    }
                                }
                            }
                        ],
                        diyGetValue: function () {
                            var me = this;
                            var data = me.getValue();
                            return data?.range;
                        },
                        diySetValue: function (data) {
                            var me = this;
                            if (data) {
                                return {
                                    range: data
                                }
                            } else {
                                me.setValue();
                            }
                        }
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
                        me.items.items.map(function (item) {
                            if (item.isValid() == false) {
                                isValid = false;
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