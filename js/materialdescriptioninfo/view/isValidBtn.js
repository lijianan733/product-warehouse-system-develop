/**
 * @author xiu
 * @date 2023/5/22
 */
Ext.Loader.syncRequire([
    'CGP.materialdescriptioninfo.controller.Controller'
])
Ext.define('CGP.materialdescriptioninfo.view.isValidBtn', {
    extend: 'Ext.button.Button',
    alias: 'widget.isvalidbtn',
    iconCls: 'icon_verification',
    margin: '10 0 0 5',
    initComponent: function () {
        var me = this,
            controller = Ext.create('CGP.materialdescriptioninfo.controller.Controller');
        me.callParent(arguments);
        me.handler = function (btn) {
            var buttonGroup = btn.ownerCt,
                container = buttonGroup.ownerCt,
                textarea = container.getComponent('textarea'),
                textareaValue = textarea.getValue(),
                resultValue = controller.valueTemplateRule(textareaValue);

            Ext.create('Ext.window.Window', {
                modal: true,
                width: 700,
                maxHeight: 700,
                constrain: true,
                autoScroll: true,
                title: i18n.getKey('校验后模板'),
                items: [
                    {
                        xtype: 'displayfield',
                        itemId: 'verificationMode',
                        autoScroll: true,
                        value: resultValue.stringFont,
                    },
                    {
                        xtype: 'textarea',
                        itemId: 'correctMode',
                        width: '100%',
                        minHeight: 300,
                        autoScroll: true,
                        value: resultValue.string,
                        listeners: {
                            focus: function () {
                                var me = this,
                                    value = me.getValue(),
                                    newData = `${value} + `;

                                // 聚焦时 如果存在值默认在后方添加+
                                value && me.setValue(newData);
                            },
                            blur: function () {
                                var me = this,
                                    value = me.getValue();
                                // 失去焦点时 如果最后一个是+字符 自动删除掉+
                                if (value.charAt(value.length - 1) === '+') {
                                    me.setValue(value.slice(0, -1))
                                }
                            }
                        },
                    },
                ],
                bbar: {
                    xtype: 'bottomtoolbar',
                    saveBtnCfg: {
                        text: i18n.getKey('再次校验'),
                        iconCls: 'icon_verification',
                        handler: function (btn) {
                            var win = btn.ownerCt.ownerCt,
                                correctMode = win.getComponent('correctMode'),
                                verificationMode = win.getComponent('verificationMode'),
                                againVerificationValue = controller.valueTemplateRule(correctMode.getValue());
                            verificationMode.setValue(null);
                            verificationMode.setValue(againVerificationValue.stringFont);
                            correctMode.setValue(againVerificationValue.string);
                        }
                    },
                    cancelBtnCfg: {
                        text: i18n.getKey('使用模板'),
                        iconCls: 'icon_agree',
                        handler: function (btn) {
                            var win = btn.ownerCt.ownerCt,
                                correctMode = win.getComponent('correctMode');
                            textarea.setValue(correctMode.getValue());
                            win.close();
                        }
                    }

                }
            }).show();
        }
    }
})