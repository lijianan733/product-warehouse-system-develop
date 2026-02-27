/**
 * Created by nan on 2024/5/13.
 *
 *
 */
Ext.define('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.ConstraintOfGroupPropertyFieldSet', {
    extend: 'CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.DiyFieldSet',
    alias: 'widget.constraint_of_group_property_fieldset',
    collapsible: false,
    header: false,
    autoScroll: true,
    margin: '10 40 10 40',
    layout: 'vbox',
    style: {
        borderRadius: '10px'
    },
    productId: null,
    isHideValue: false,//组件是否隐藏值输入组件
    isCanAddOrDelete: true,//是否可以进行编辑和添加
    value: null,//编辑时传入的数据
    outGroup: null,
    deleteSrc: path + 'ClientLibs/extjs/resources/themes/images/shared/fam/remove.png',
    addImgUrl: path + 'ClientLibs/extjs/resources/themes/images/shared/fam/add.png',
    switchUrl: path + 'ClientLibs/extjs/resources/themes/images/ux/switchType.png',
    isValid: function () {
        var me = this;
        return true;
    },
    getValue: function () {
        var me = this;
        var outGroup = me.outGroup;
        var result = {
            "group": outGroup,
            "data": []
        };
        var propertyContainer = me.getComponent('propertyContainer');
        for (var i = 0; i < propertyContainer.items.items.length; i++) {
            var item = propertyContainer.items.items[i];
            var propertyData = item.getComponent('attributePropertyValue').getValue();
            var attributePropertyValue = {
                id: JSGetUUID(),
                "clazz": "com.qpp.cgp.domain.attributeproperty.AttributePropertyValue",
                "value": {
                    "clazz": "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                    "value": propertyData.propertyValue,
                    type: 'String'
                },
                "propertyPath": {
                    id: JSGetUUID(),
                    clazz: 'com.qpp.cgp.domain.attributeproperty.PropertyPathDto',
                    entryLink: null,
                    attributeProfile: {
                        "clazz": "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                        "_id": outGroup.profile._id,
                        "name": outGroup.profile.name,
                        code: outGroup.profile.code,
                    },
                    attributeGroupCode: outGroup.code,
                    propertyName: propertyData.propertyName
                }
            };
            result.data.push(attributePropertyValue);
        }
        return result;
    },
    setValue: function () {
        var me = this;
    },
    constructor: function (config) {
        var me = this;
        config.title = "<font size='2' style= 'font-size: larger;color:green;font-weight: bold'>" + i18n.getKey(config.title) + '</font>'
        me.callParent(arguments);
    },
    initComponent: function () {
        var me = this;
        me.items = [{
            xtype: 'toolbar',
            width: '100%',
            border: true,
            items: [
                {
                    xtype: 'button',
                    iconCls: 'icon_add',
                    disabled: !me.isCanAddOrDelete,
                    text: i18n.getKey('add'),
                    handler: function (btn) {
                        var fieldSet = btn.ownerCt.ownerCt;
                        fieldSet.addAttributeProperty(null, fieldSet.isCanAddOrDelete)
                    }
                },
            ]
        }, {
            xtype: 'panel',
            width: '100%',
            maxHeight: 400,
            autoScroll: true,
            margin: '0 0 10 0',
            border: false,
            itemId: 'propertyContainer'
        }];
        me.callParent();
        me.legend.on('afterrender', function () {
            arguments[0].el.dom.style.margin = '0 auto';
        });
        if (!Ext.isEmpty(me.value)) {
            for (var i = 0; i < me.value.length; i++) {
                me.addAttributeProperty(me.value[i], me.isCanAddOrDelete);
            }
        } else {
            me.addAttributeProperty(null, me.isCanAddOrDelete);
        }
    },
    addAttributeProperty: function (data, isCanAddOrDelete) {
        var me = this;
        var propertyContainer = me.getComponent('propertyContainer');
        var container = {
            xtype: 'fieldcontainer',
            margin: '5 0 5 0',
            width: '100%',
            style: {
                borderWidth: '0 0 1px 0',
                borderStyle: 'groove',
                borderColor: '#fff8f8'
            },
            layout: {
                type: 'hbox',
                align: 'middle',
                pack: 'center'
            },
            items: [
                {
                    xtype: 'displayfield',
                    padding: '0 10 0 10 ',
                    itemId: 'delete',
                    disabled: !isCanAddOrDelete,
                    value: '<img class="tag" title="点击进行清除数据" style="height:16px;width: 16px;cursor: pointer" src="' + me.deleteSrc + '">',
                    listeners: {
                        render: function (display) {
                            var a = display.el.dom.getElementsByTagName('img')[0]; //获取到该html元素下的a元素
                            var ela = Ext.fly(a); //获取到a元素的element封装对象
                            ela.on("click", function () {
                                if (display.disabled == true) {
                                    return;
                                }
                                Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('是否清除已填写的数据'), function (selector) {
                                    if (selector === 'yes') {
                                        var container = display.ownerCt;
                                        var panel = container.ownerCt;
                                        panel.remove(container);
                                    }
                                })
                            });
                        }
                    }
                },
                {
                    xtype: 'fieldcontainer',
                    width: '100%',
                    itemId: 'attributePropertyValue',
                    defaults: {
                        width: 300,
                    },
                    getValue: function () {//每个property都是单独一条记录
                        var me = this;
                        var result = {
                            propertyName: me.getComponent('propertyName').getValue(),
                            propertyValue: me.getComponent('propertyValue').getValue()
                        };
                        console.log(result);
                        return result;
                    },
                    items: [
                        {
                            xtype: 'combo',
                            store: {
                                xtype: 'store',
                                fields: [
                                    'value',
                                    'display'
                                ],
                                data: [
                                    {
                                        value: 'Value',
                                        display: 'Value'
                                    }, {
                                        value: 'Enable',
                                        display: 'Enable'
                                    }, {
                                        value: 'Hidden',
                                        display: 'Hidden'
                                    }, {
                                        value: 'Require',
                                        display: 'Require'
                                    }, {
                                        value: 'ReadOnly',
                                        display: 'ReadOnly'
                                    }]
                            },
                            displayField: 'display',
                            valueField: 'value',
                            readOnly: !isCanAddOrDelete,
                            fieldStyle: isCanAddOrDelete ? 'background-color:white' : 'background-color:silver',
                            autoSelect: true,
                            editable: false,
                            name: 'propertyName',
                            allowBlank: false,
                            itemId: 'propertyName',
                            lastQuery: '',//一个奇怪的逻辑
                            fieldLabel: i18n.getKey('propertyName'),
                            listeners: {
                                expand: function () {
                                    var me = this;
                                    var propertyContainer = me.ownerCt.ownerCt.ownerCt;
                                    var currentPropertyName = me.getValue();
                                    var hasUsePropertys = [];
                                    for (var i = 0; i < propertyContainer.items.items.length; i++) {
                                        var container = propertyContainer.items.items[i];
                                        var propertyName = container.getComponent('attributePropertyValue').getComponent('propertyName').getValue();
                                        if (propertyName != currentPropertyName) {
                                            hasUsePropertys.push(propertyName);
                                        }
                                    }
                                    me.store.clearFilter(true);
                                    me.store.filterBy(function (item) {
                                        if (Ext.Array.contains(hasUsePropertys, item.get('value'))) {
                                            return false;
                                        } else {
                                            return true
                                        }
                                    });
                                },
                                change: function (field, newValue, oldValue) {
                                    var propertyValue = field.ownerCt.getComponent('propertyValue');
                                    var map = {
                                        Value: [{
                                            value: 'RecoverGroupDefaultValue',
                                            display: '默认值'
                                        }, {
                                            value: 'ClearGroupValue',
                                            display: '空值'
                                        }],
                                        Enable: [{
                                            value: 'GroupEnable',
                                            display: 'true'
                                        }, {
                                            value: 'GroupDisable',
                                            display: 'false'
                                        }],
                                        Hidden: [{
                                            value: 'GroupHidden',
                                            display: 'true'
                                        }, {
                                            value: 'GroupDisplay',
                                            display: 'false'
                                        }],
                                        Require: [{
                                            value: 'GroupRequired',
                                            display: '必填'
                                        }, {
                                            value: 'GroupOptional',
                                            display: '非必填'
                                        }],
                                        ReadOnly: [{
                                            value: 'GroupNotReadOnly',
                                            display: '非只读'
                                        }, {
                                            value: 'GroupReadOnly',
                                            display: '只读'
                                        }]
                                    };
                                    propertyValue.store.proxy.data = map[newValue];
                                    propertyValue.store.load();
                                },
                            }
                        },
                        {
                            xtype: 'combo',
                            fieldLabel: 'propertyValue',
                            itemId: 'propertyValue',
                            name: 'value',
                            allowBlank: false,
                            editable: false,
                            displayField: 'display',
                            valueField: 'value',
                            store: {
                                xtype: 'store',
                                fields: [
                                    'value',
                                    'display'
                                ],
                                data: []
                            }
                        }
                    ],
                    listeners: {
                        afterrender: function () {
                            var me = this;
                            if (data) {
                                me.getComponent('propertyName').setValue(data.propertyPath.propertyName);
                                me.getComponent('propertyValue').setValue(data.value.value);
                            }
                        }
                    }
                }
            ]
        };
        propertyContainer.add(container);
    },
})
