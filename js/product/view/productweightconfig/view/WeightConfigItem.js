/**
 * @author xiu
 * @date 2022/9/26
 */
Ext.Loader.syncRequire([
    'CGP.common.conditionv2.view.ValueFieldV2',
    'CGP.common.condition.view.UseTemplateBtn',
    'CGP.common.conditionv2.view.KeyToConditionGrid'
])
Ext.define('CGP.product.view.productweightconfig.view.WeightConfigItem', {
    extend: 'Ext.ux.form.field.UxFieldSet',
    alias: 'widget.weightconfigitem',
    style: {
        padding: '20 25 20 25',
        borderRadius: '8px'
    },
    defaults: {
        width: 350,
        margin: '10 25 0 25',
    },
    autoScroll: true,
    isWindow: null,
    count: 0,
    type: null,
    layout: {
        type: 'vbox'
    },
    productId: null,
    contextStore: null,
    initComponent: function () {
        var me = this;
        var contextStore = Ext.data.StoreManager.get('contextStore');
        me.componentId = JSGetUUID();
        me.items = [
            {
                xtype: 'numberfield',
                name: '_id',
                itemId: '_id',
                hidden: true,
                fieldLabel: i18n.getKey('id'),
            },
            {
                xtype: 'textfield',
                name: 'clazz',
                itemId: 'clazz',
                hidden: true,
                value: 'com.qpp.cgp.domain.product.weight.ProductWeightConfig',
                fieldLabel: i18n.getKey('clazz'),
            },
            {
                xtype: 'textfield',
                name: 'description',
                itemId: 'description',
                allowBlank: false,
                fieldLabel: i18n.getKey('description'),
            },
            {
                xtype: 'combo',
                name: 'mode',
                itemId: 'mode',
                allowBlank: false,
                editable: false,
                fieldLabel: i18n.getKey('计重结果'),
                displayField: 'value',
                valueField: 'key',
                value: 'single',
                /*
                                tipInfo: 'single 计算结果是单物品重量<br>total 计算结果是总重量',
                */
                store: {
                    fields: ['value', 'key'],
                    data: [
                        {
                            key: 'single',
                            value: '单个产品重量'
                        },
                        {
                            key: 'total',
                            value: '订单项总重量'
                        }
                    ]
                },
            },
            {
                xtype: 'textfield',
                name: 'type',
                itemId: 'type',
                hidden: true,
                value: me.type,
                fieldLabel: i18n.getKey('type'),
            },
            /*      {
                      xtype: 'uxfieldset',
                      title: i18n.getKey('重量值'),
                      width: 600,
                      name: 'valueDto',
                      itemId: 'valueDto',
                      margin: '10 25 25 25',
                      extraButtons: {
                          addBtn: {
                              xtype: 'button',
                              itemId: 'switch',
                              iconCls: 'icon_switch',
                              margin: '0 15 0 15',
                              ui: 'default-toolbar-small',
                              text: i18n.getKey('切换输入方式'),
                              handler: function (btn) {
                                  var fieldSet = btn.ownerCt.ownerCt;
                                  for (var i = 0; i < fieldSet.items.items.length; i++) {
                                      var item = fieldSet.items.items[i];
                                      item.setVisible(item.hidden);
                                      item.setDisabled(!item.disabled);
                                  }
                              }
                          },
                      },
                      items: [
                          {
                              xtype: 'valuefieldv2',
                              productId: me.productId,
                              contextStore: contextStore,
                              itemId: 'value',
                              allowBlank: false,
                              name: 'value',
                              margin: '10 25 25 25',
                              width: '100%',
                              fieldLabel: i18n.getKey('value') + i18n.getKey('(克)'),
                              itemsConfig: {
                                  valueType: {
                                      value: 'Number',
                                      readOnly: true,
                                  },
                                  numberValue: {
                                      minValue: 0,
                                  }
                              }
                          },
                          {
                              xtype: 'uxfieldcontainer',
                              hidden: true,
                              disabled: true,
                              margin: '10 25 0 25',
                              width: '100%',
                              name: 'function',
                              itemId: 'function',
                              defaults: {
                                  width: '100%',
                                  margin: '5 0 5 50',
                              },
                              layout: {
                                  type: 'vbox',
                                  align: 'left'
                              },
                              fieldLabel: i18n.getKey('value') + i18n.getKey('(克)'),
                              items: [
                                  {
                                      xtype: 'textfield',
                                      itemId: 'clazz',
                                      name: 'clazz',
                                      hidden: true,
                                      value: 'CustomizeFunction'
                                  },
                                  {
                                      xtype: 'uxtextarea',
                                      name: 'expression',
                                      itemId: 'expression',
                                      toolbarConfig: {
                                          items: [
                                              {
                                                  xtype: 'usetemplatebtn'
                                              }
                                          ]
                                      },
                                      textareaConfig: {
                                          grow: true,
                                          emptyText: '自定义表达式',
                                          minHeight: 100,
                                          name: 'message',
                                          height: null,
                                          anchor: '100%'
                                      },
                                  }
                              ]
                          }
                      ],
                      diySetValue: function (data) {
                          var me = this;
                          if (data) {
                              var fun = data.function;
                              if (fun?.clazz == 'CustomizeFunction') {
                                  if (me.rendered) {
                                      var btn = me.legend.getComponent('switch');
                                      btn.handler(btn);
                                      setTimeout(function () {
                                          me.getComponent('function').setValue(data.function);
                                      }, 500);
                                  }
                              } else {
                                  me.getComponent('value').setValue(fun.paragraph.P1.value);
                              }
                          }
                      },
                      diyGetValue: function () {
                          var me = this;
                          var data = me.getValue();
                          if (data.function) {
                              return {
                                  clazz: 'ExpressionDto',
                                  inputs: null,
                                  resultType: 'Number',
                                  function: data.function
                              }
                          } else if (data.value) {
                              return {
                                  clazz: 'ExpressionDto',
                                  inputs: null,
                                  resultType: 'Number',
                                  function: {
                                      clazz: "TemplateFunction",
                                      name: "template.js",
                                      type: "expression",
                                      template: "function expression(args) { ${P1} }",
                                      component: "ConditionValue",
                                      paragraph: {
                                          //条件结构
                                          "P1": {
                                              clazz: "ReturnStructure",
                                              value: data.value
                                          }
                                      }
                                  }
                              };
                          }
                      }
                  },*/
            {
                xtype: 'key_to_condition_grid',
                width: 700,
                name: 'valueDto',
                itemId: 'valueDto',
                margin: '10 25 25 25',
                fieldLabel: i18n.getKey('重量值'),
                returnType: 'ExpressionDto',
                allowBlank: false,
                winConfig: {
                    formConfig: {
                        selectType: 'NON',
                        valueType: 'Number',
                        outputValueFieldConfig: {
                            initBaseConfig: {
                                clazzReadOnly: false,
                                defaultClass: 'ConstantValue',//ConstantValue,ProductAttributeValue,ContextPathValue,CalculationValue，
                                defaultValueType: 'Number',
                                valueTypeReadOnly: true,
                            },
                        },//输出值的组件配置
                    }
                },
                contextStore: contextStore,
            }
        ];
        me.callParent();
        me.on('afterrender', function () {
            var component = this.query('[isFormField=true]');
            component.map(function (item) {
                item.on('change', function () {
                    if (!me.isWindow && me.count !== 0) {
                        me.setTitle('<font color="green">' + i18n.getKey(me.itemId) + '</font>' + '(<font color="red">' + i18n.getKey('未保存') + '</font>)');
                    }
                    me.count++;
                })
            });
        });
    },
})
