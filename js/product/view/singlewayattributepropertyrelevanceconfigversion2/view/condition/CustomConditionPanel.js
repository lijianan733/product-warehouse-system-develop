/**
 * Created by nan on 2020/8/20.
 */
Ext.define('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.condition.CustomConditionPanel', {
    extend: 'Ext.panel.Panel',
    bodyStyle: {
        borderColor: 'silver'
    },
    padding: 15,
    itemId: 'conditionPanel',
    layout: {
        type: 'accordion',
        titleCollapse: true,
        animate: true,
        multi: true,
        activeOnTop: false
    },
    productId: null,
    maxHeight: 350,
    header: false,
    autoScroll: true,
    checkOnly: false,//是否只查看
    items: [],
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'panel',
                title: '自定义执行条件',
                layout: 'fit',
                tbar: [
                    {
                        xtype: 'button',
                        text: i18n.getKey('help'),
                        iconCls: 'icon_help',
                        handler: function (btn) {
                            Ext.Msg.alert(
                                i18n.getKey('prompt'),
                                "id为标识的写法:\nprofiles['profilesId']['属性Id']['Value'][0] > 0;选项类型['value']后需要加[0]\n" +
                                "code为标识的写法:\nprofileValues['profileCode']['Sku属性Code']['Value']>0"
                            )
                        }
                    },
                    {
                        xtype: 'button',
                        text: '编辑表达式',
                        itemId: 'edit',
                        iconCls: 'icon_edit',
                        handler: function (btn) {
                            var panel = btn.ownerCt.ownerCt;
                            var textarea = panel.down('textarea');
                            var str = textarea.getValue();
                            var contextStore = Ext.data.StoreManager.get('contentAttributeStore');
                            var win = Ext.create('CGP.common.condition.view.customexpression.CustomConditionWindow', {
                                animateTarget: btn.el,//动画的起点
                                initData: str,
                                contextType: 'profile',
                                profileStore: Ext.data.StoreManager.get('profileStore'),
                                contentAttributeStore: contextStore,
                                saveHandler: function (str) {
                                    var me = this;
                                    textarea.setValue(str);
                                }
                            });
                            win.show()
                        }
                    },
                    {
                        xtype: 'displayfield',
                        value: '<font color="red">该处只能写表达式;不能写if,for等代码片段</font>'
                    }
                ],
                items: [
                    {
                        xtype: 'textarea',
                        allowBlank: false,
                        minHeight: 120,
                        itemId: 'diyCondition',
                        maxHeight: 150,
                        msgTarget: 'qtip',
                        readOnly: me.checkOnly,
                        emptyText: '格式如下: xx>0 && xx<2 类似的表达式'
                    }
                ]
            }
        ];
        me.callParent();
    },
    isValid: function () {
        var me = this;
        var textarea = me.items.items[0].items.items[0];
        if (me.hidden == false) {
            return textarea.isValid();
        } else {
            return true;
        }
    },
    getValue: function () {
        var me = this;
        var textarea = me.items.items[0].items.items[0];
        var result = {
            clazz: 'com.qpp.cgp.domain.executecondition.InputCondition',
            conditionType: 'custom',
            operation: null
        };
        var operation = {
            operations: [],
            clazz: 'com.qpp.cgp.domain.executecondition.operation.CustomExpressionOperation',
            expression: textarea.getValue()
        };
        result.operation = operation;
        return result;
    },
    setDisabled: function (disabled) {
        var me = this;
        me.callParent(arguments);
        var textarea = me.items.items[0].items.items[0];
        textarea.setDisabled(disabled);
    },
    setValue: function (data) {
        var me = this;
        var textarea = me.items.items[0].items.items[0];
        var expression = data.operation.expression;
        textarea.setValue(expression);
    }
})
