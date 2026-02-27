/**
 * Created by nan on 2020/8/24.
 */

/**
 *详细页
 **/
Ext.Loader.syncRequire([
    'CGP.pagecontentschemav3.model.PageContentSchema',
    'CGP.pagecontentschemav3.view.ShapeConfigFieldSet'
]);
Ext.define('CGP.pagecontentschemav3.view.Information', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    alias: 'widget.information',
    padding: '10 30 10 30',
    title: i18n.getKey('information'),
    defaults: {
        width: 550,
        labelAlign: 'left',
        labelWidth: 50
    },
    isValidForItems: true,//是否校验时用item.forEach来处理
    itemId: 'information',
    initComponent: function () {
        var me = this;
        me.items = [
            {
                name: '_id',
                xtype: 'hiddenfield',
                fieldLabel: i18n.getKey('_id'),
                itemId: '_id'
            },
            {
                name: 'name',
                xtype: 'textfield',
                fieldLabel: i18n.getKey('name'),
                itemId: 'name'
            },
            {
                name: 'description',
                xtype: 'textfield',
                fieldLabel: i18n.getKey('description'),
                itemId: 'description'
            }, {
                name: 'code',
                xtype: 'textfield',
                fieldLabel: i18n.getKey('code'),
                itemId: 'code'
            },
            {
                name: 'width',
                fieldLabel: i18n.getKey('width'),
                xtype: 'numberfield',
                hideTrigger: true,
                itemId: 'width',
                allowBlank: false,
                emptyText: 'width，height向上取整',
                submitEmptyText: false,
                plugins: [{
                    ptype: 'extra_component',
                    clazz: 'com.qpp.cgp.domain.bom.dynamic.ExpressionValue',
                    valueType: 'Number',
                    isCreate: false,//不用理，必定为编辑
                    getCurrentPath: function () {
                        return {
                            attributePath: `$`,
                            property: 'width'
                        }
                    }
                }]
            },
            {
                name: 'height',
                fieldLabel: i18n.getKey('height'),
                xtype: 'numberfield',
                hideTrigger: true,
                itemId: 'height',
                allowBlank: false,
                emptyText: 'width，height向上取整',
                submitEmptyText: false,
                plugins: [{
                    ptype: 'extra_component',
                    clazz: 'com.qpp.cgp.domain.bom.dynamic.ExpressionValue',
                    valueType: 'Number',
                    isCreate: false,//不用理，必定为编辑
                    getCurrentPath: function () {
                        return {
                            attributePath: `$`,
                            property: 'height'
                        }
                    }
                }]
            },
            {
                name: 'structVersion',
                fieldLabel: i18n.getKey('配置版本'),
                xtype: 'numberfield',
                hideTrigger: true,
                itemId: 'structVersion',
                allowBlank: false,
                value: 3,
                readOnly: true,
                submitEmptyText: false,
                diySetValue: Ext.emptyFn,
            },
            {
                name: 'clipPath',
                xtype: 'shapeconfigfieldset',
                title: i18n.getKey('clipPath'),
                itemId: 'clipPath',
                labelAlign: 'top',
                minHeight: 0,
                onlySubProperty: true,
            },
            {
                xtype: 'uxfieldset',
                title: i18n.getKey('可视范围'),
                name: 'bound',
                itemId: 'bound',
                labelAlign: 'top',
                legendItemConfig: {
                    disabledBtn: {
                        hidden: false,
                        disabled: false,
                        isUsable: false,//初始化时，是否是禁用
                    },
                },
                defaults: {
                    width: 200,
                    allowBlank: false,
                    margin: '5 25',
                    allowDecimals: false

                },
                layout: 'column',
                items: [
                    {
                        xtype: 'numberfield',
                        name: 'x',
                        itemId: 'x',
                        value: 0,
                        fieldLabel: '可视范围起点横坐标(x)',
                        diySetValue: function (data) {
                            var me = this;
                            if (Ext.isEmpty(data)) {
                                me.setValue(0);
                            } else {
                                me.setValue(data);
                            }
                        }
                    },
                    {
                        xtype: 'numberfield',
                        name: 'y',
                        itemId: 'y',
                        value: 0,
                        fieldLabel: '可视范围起点纵坐标(y)',
                        diySetValue: function (data) {
                            var me = this;
                            if (Ext.isEmpty(data)) {
                                me.setValue(0);
                            } else {
                                me.setValue(data);
                            }
                        }
                    },
                    {
                        xtype: 'numberfield',
                        name: 'width',
                        itemId: 'width',
                        minHeight: 0,
                        fieldLabel: '可视范围宽度(width)',
                    },
                    {
                        xtype: 'numberfield',
                        name: 'height',
                        itemId: 'height',
                        minHeight: 0,
                        fieldLabel: '可视范围高度(height)',
                    }
                ],
                diyGetValue: function () {
                    var me = this;
                    var data = me.getValue();
                    if (data) {
                        return [data.x, data.y, data.width, data.height];
                    } else {
                        return null;

                    }
                },
                diySetValue: function (data) {
                    var me = this;
                    if (data) {
                        var newData = {
                            x: data[0],
                            y: data[1],
                            width: data[2],
                            height: data[3]
                        };
                        me.setValue(newData);
                    } else {
                    }
                }
            }
        ];
        me.callParent(arguments);

    },
    refreshData: function (data) {
        var me = this;
        Ext.Array.each(me.items.items, function (item) {
            if (item.xtype == 'gridfield') {
                data[item.name] = item.setSubmitValue();
            } else {
                item.setValue(data[item.name]);
            }
        });

    }
});
