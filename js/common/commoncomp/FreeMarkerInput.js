/**
 * @Description: freemark
 * @author nan
 * @date 2024/8/7
 */
Ext.define('CGP.common.commoncomp.FreeMarkerInput', {
    extend: 'Ext.ux.form.field.UxTextAreaV2',
    alias: 'widget.freemarker_input',
    contentAttributeStore: null,
    initComponent: function () {
        var me = this;
        me.toolbarConfig = {
            items: [
                {
                    xtype: 'button',
                    text: '编辑',
                    iconCls: 'icon_edit',
                    handler: function () {
                        var win = Ext.create('CGP.common.condition.view.customexpression.CustomConditionWindow', {
                            title: 'freeMarker模板编辑',
                            textarea: me,
                            initData: me.getValue(),
                            contentAttributeStore: me.contentAttributeStore,
                            contentPanel: {
                                //动态的配置
                                materialSpuNameContextPanelCfg: {
                                    buildContextStr: function (record) {
                                        return '${' + 'attrs' + '["' + record.get('key') + '"]' + '}';
                                    },
                                },
                                skuIdContextPanelCfg: {
                                    buildContextStr: function (record) {
                                        return '${' + record.get('path') + '["' + record.get('key') + '"]' + '}';
                                    },
                                },
                                skuCodeContextPanelCfg: {
                                    buildContextStr: function (record) {
                                        return '${' + record.get('path') + '["' + record.get('key') + '"]' + '}';
                                    },
                                }
                            },
                            getValue: function () {
                                var win = this;
                                var expressionPanel = win.getComponent('expression');
                                var calculationExpression = expressionPanel.getComponent('calculationExpression');
                                var str = calculationExpression.codeMirror.getValue();
                                return str;
                            },
                            setValue: function (data) {
                                var me = this;
                                var calculationExpression = me.query('[itemId=calculationExpression]');
                                calculationExpression.setValue(data);
                            },
                            isValid: function () {
                                return true;
                            },
                            saveHandler:function (){
                                var win =this;
                                var str = win.getValue();
                                win.textarea.setValue(str);
                                win.close();
                            },
                        });
                        win.show(null, function () {
                            win.center();
                            //隐藏编辑工具栏
                            var expressionPanel = win.query('[itemId=expression]')[0];
                            var toolbar = expressionPanel.getDockedItems()[0];
                            toolbar.removeAll();
                            toolbar.add([
                                {
                                    xtype: 'button',
                                    text: '模板',
                                    disabled: true,
                                    menu: [
                                        {
                                            text: '模板一'
                                        },
                                        {
                                            text: '模板二'
                                        }
                                    ],
                                    handler: function (btn) {
                                        var me = this;
                                        var panel = me.up('[itemId=expression]');
                                        panel.ownerCt.insertAtCursor('xxxxxxxxxxx');
                                    }
                                }
                            ]);
                            //隐藏详情
                            var extraFeaturePanel = win.query('[itemId=extraFeature]')[0];
                            extraFeaturePanel.hide();
                            //隐藏id上下文，只留code
                            var skuIdContextPanel = win.query('[itemId=skuIdContextPanelCfg]')[0];
                            if(skuIdContextPanel){
                                skuIdContextPanel?.hide();
                                for (var i = 0; i < skuIdContextPanel.ownerCt.items.items.length; i++) {
                                    var item = skuIdContextPanel.ownerCt.items.items[i];
                                    console.log('xxxxxxxx');
                                    if (item.isVisible() == true) {
                                        item.expand();
                                        item.view.refresh()
                                        break;
                                    }
                                }
                            }
                            //隐藏过滤栏
                            var filterToolbar = win.query('[itemId=filterToolbar]')[0];
                            filterToolbar?.disable();

                        });
                    }
                }
            ]
        };
        me.callParent();
    },
})
