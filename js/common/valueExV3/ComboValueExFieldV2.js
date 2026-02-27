/**
 * @Description: 指定内置配置,和自定义配置
 * @author nan
 * @date 2023/2/1
 */
Ext.Loader.syncRequire([
    'CGP.common.valueExV3.model.ExpressionModel'
])
Ext.define("CGP.common.valueExV3.ComboValueExFieldV2", {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    alias: 'widget.combo_valueex_fieldv2',
    defaults: {},
    labelAlign: 'left',
    layout: {
        type: 'hbox',
    },
    resultType: 'Boolean',//Boolean表达式返回值类型,大写开头的数据类型
    returnType: 'expression',//返回的数据结构类型,expression||valueEx
    allowBlank: true,
    exampleData: null,//内置数据数组 [{display:'',expression:'expression function(){},tag:'xxx'}]
    defaultValueTag: '',//默认选中的配置标识
    errorInfo: '',
    comboConfig: null,
    initComponent: function () {
        var me = this;
        me.exampleData = me.exampleData || [
            {display: 'true', expression: 'function expression(args){return (true);}', tag: 'true'},
            {display: 'false', expression: 'function expression(args){return (false);}', tag: 'false'}
        ];
        me.exampleData.push({expression: null, display: '自定义', tag: 'custom'});
        me.items = [
            Ext.Object.merge({
                xtype: 'combo',
                itemId: 'expressionCombo',
                store: {
                    xtype: 'store',
                    fields: [
                        'display',
                        'expression',
                        'tag'//标识
                    ],
                    data: me.exampleData
                },
                displayField: 'display',
                valueField: 'tag',
                editable: false,
                haveReset: true,
                allowBlank: me.allowBlank,
                flex: 1,
                value: me.defaultValueTag,
                margin: '0px 5px 0px 0px',
            }, me.comboConfig),
            {
                xtype: 'button',
                text: i18n.getKey('查看'),
                iconCls: 'icon_check',
                width: 60,
                handler: function () {
                    me.expressionWind();
                }
            },
        ];
        me.callParent();
        const expressionCombo = me.getComponent('expressionCombo');
        expressionCombo.on('select', function (comp, selection) {
            var me = this;
            var comboValueExField = me.ownerCt;
            var tag = selection[0].raw.tag;
            if (tag != 'custom') {

            } else if (tag == 'custom') {
                comboValueExField.expressionWind();
            }
        })
    },
    expressionWind: function () {
        var me = this;
        var comboVal = me.getComponent('expressionCombo').getValue();
        if (comboVal) {
            var expression = '';
            me.exampleData.map(function (item) {
                if (comboVal == item.tag) {
                    expression = item.expression;
                }
            });
            var readOnly = (comboVal != 'custom');
            var win = Ext.create('CGP.common.condition.view.customexpression.CustomConditionWindow', {
                initData: expression,
                contextType: 'normal',
                contentAttributeStore: me.contentAttributeStore,
                readOnly: readOnly,
                saveHandler: function (str) {
                    //只有custom能保存
                    var store = me.getComponent('expressionCombo').store;
                    store.proxy.data.map(function (item) {
                        if (item.tag == 'custom') {
                            item.expression = str;
                        }
                    });
                },
            });
            win.show();
        }
    }
    ,
    isValid: function () {
        var me = this;
        if (me.allowBlank == false) {
            var isValid = me.getComponent('expressionCombo').isValid();
            if (isValid == false) {
                me.errorInfo = '不允许为空';
            } else {
                var tag = me.getComponent('expressionCombo').getValue();
                var expression = '';
                me.exampleData.map(function (item) {
                    if (item.tag == tag) {
                        expression = item.expression;
                    }
                });
                isValid = !Ext.isEmpty(expression);
                if (isValid == false) {
                    me.errorInfo = '自定义表达式不允许为空';
                }
            }
            return isValid;
        } else {
            return true;
        }
    }
    ,
    getErrors: function () {
        var me = this;
        return me.errorInfo;
    }
    ,
    getValue: function () {
        var me = this;
        if (me.rendered) {
            var tag = me.getComponent('expressionCombo').getValue();
            var expression = '';
            me.exampleData.map(function (item) {
                if (item.tag == tag) {
                    expression = item.expression;
                }
            });
            if (expression) {
                var result = {
                    "clazz": "com.qpp.cgp.expression.Expression",
                    "resultType": me.resultType,
                    "expressionEngine": "JavaScript",
                    "inputs": [],
                    "expression": expression,
                    "multilingualKey": "com.qpp.cgp.expression.Expression"
                };
                if (me.returnType == 'expression') {
                    return result;
                } else if (me.returnType == 'valueEx') {
                    return {
                        "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                        "type": me.resultType,
                        "defaultValue": "",
                        "expression": result,
                        "constraints": []
                    }
                }
            } else {
                return null;
            }
        } else {
            return me.value;
        }
    }
    ,
    setValue: function (data) {
        var me = this;
        var expression = '';
        if (data) {
            if (me.returnType == 'expression') {
                expression = data.expression;
            } else if (me.returnType == 'valueEx') {
                expression = data.expression.expression;
            }
            var tag = '';
            if (expression) {
                me.exampleData.map(function (item) {
                    if (item.expression == expression) {
                        tag = item.tag;
                    }
                });
            }
            if (Ext.isEmpty(tag)) {
                tag = 'custom';
                me.exampleData.map(function (item) {
                    if (item.tag == 'custom') {
                        item.expression = expression;
                    }
                });
                me.getComponent('expressionCombo').store.load();
            }
            me.getComponent('expressionCombo').setValue(tag);
        }
    }
})