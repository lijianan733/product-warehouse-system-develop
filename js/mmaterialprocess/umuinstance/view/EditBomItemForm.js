/**
 * Created by nan on 2020/3/18.
 */
Ext.define('CGP.mmaterialprocess.umuinstance.view.EditBomItemForm', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    requires: ['Ext.ux.form.ErrorStrickForm'],
    itemId: 'editBomItemForm',
    defaults: {
        allowBlank: true,
        padding: '10 25 0 25',
        width: 400
    },
    setValue: function (data) {
        var me = this;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.xtype == 'gridfieldwithcrud') {
                item.setSubmitValue(data[item.getName()]);
            } else if (item.getName() == 'material') {
                console.log(item)
                item.el.query('a')[0].text = data[item.getName()].idReference;
            } else {
                item.setValue(data[item.getName()]);
            }
        }
    },
    /**
     * 设置只读，
     * 把工具栏和actioncolumn列隐藏
     * @param isReadOnly
     */
    setReadOnly: function (isReadOnly) {
        var me = this;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            item.setReadOnly(isReadOnly);
        }
    },
    initComponent: function () {
        var me = this;
        var UMUStore = Ext.create('CGP.mmaterialprocess.umu.store.UMUStore');
        var roundingPointTypeStore = Ext.create('CGP.mmaterialprocess.roundingpointtype.store.RoundingPointTypeStore', {});
        me.items = [
            {
                xtype: 'displayfield',
                fieldLabel: i18n.getKey('UMUInstance'),
                name: 'material',
                itemId: 'material',
                value: '<a href="#")>无</a>',
                listeners: {
                    render: function (display) {
                        
                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                        ela.on("click", function (event, el) {
                            JSOpen({
                                id: 'umuinstance' + JSGetUUID(),
                                url: path + "partials/mmaterialprocess/umuinstance/main.html?_id=" + el.text,
                                title: i18n.getKey('check') + i18n.getKey('UMUInstance'),
                                refresh: true
                            });
                        });
                    }
                }
            },
            {
                name: 'mbiId',
                xtype: 'textfield',
                itemId: 'mbiId',
                fieldLabel: i18n.getKey('原BomItemId')
            },
            {
                name: 'qty',
                xtype: 'numberfield',
                itemId: 'qty',
                minValue: 0,
                fieldLabel: i18n.getKey('qty')
            },
            {
                name: 'isPrimary',
                xtype: 'checkbox',
                text: i18n.getKey('isPrimary'),
                itemId: 'isPrimary',
                fieldLabel: i18n.getKey('isPrimary')
            },
            {
                name: 'clonedIndex',
                xtype: 'numberfield',
                allowBlank: true,
                minValue: -1,
                allowDecimals: true,
                itemId: 'clonedIndex',
                fieldLabel: i18n.getKey('clonedIndex')
            }, {
                name: 'isPrimary',
                xtype: 'checkbox',
                text: i18n.getKey('isPrimary'),
                itemId: 'isPrimary',
                fieldLabel: i18n.getKey('isPrimary')
            }
        ];
        me.callParent();
    }
})
