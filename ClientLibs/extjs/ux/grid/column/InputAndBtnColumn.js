/**
 * @Description: columns中输入框
 * @author xiu
 * @date 2025/9/3
 */
Ext.define('Ext.ux.grid.column.InputAndBtnColumn', {
    extend: 'Skirtle.grid.column.Component',
    alias: 'widget.input_and_btn_column',
    btnConfig: null,
    inputConfig: null,
    initComponent: function () {
        var me = this;

        me.renderer = function (value, metaData, record, row, col, store, view) {
            var grid = view.ownerCt,
                dataIndex = metaData.column.dataIndex;

            record.store.proxy.data[record.index][dataIndex] = value;

            return {
                xtype: 'uxfieldcontainer',
                defaults: {},
                margin: 0,
                layout: 'hbox',
                outGrid: grid,
                items: [
                    Ext.Object.merge({
                        xtype: 'textfield',
                        value: value,
                        readOnly: true,
                        allowBlank: false,
                        addCls: Ext.emptyFn,
                        itemId: 'inputField',
                        flex: 1,
                        listeners: {
                            change: function (field, newValue, oldValue) {
                                record.store.proxy.data[record.index][dataIndex] = newValue;
                                record.store.load();
                            }
                        }
                    }, me.inputConfig),
                    Ext.Object.merge({
                        xtype: 'button',
                        itemId: 'btn',
                        margin: '2 0 0 2',
                        text: i18n.getKey('选择'),
                        handler: function (btn) {
                            var container = btn.ownerCt,
                                grid = container.outGrid,
                                inputField = container.getComponent('inputField'),
                                inputFieldValue = inputField.getValue();

                            console.log(grid);
                        }
                    }, me.btnConfig),
                ]
            }
        }
        me.callParent();
    }
})

