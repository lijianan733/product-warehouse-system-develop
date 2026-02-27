/**
 * @author nan
 * @date 2025/10/14
 * @description 输入propertyModelId的组件，输入过一次后，会记录以前输入信息
 */
Ext.define('CGP.common.commoncomp.PropertyModelIdCombo', {
    extend: 'Ext.form.field.ComboBox',
    alias: 'widget.property_model_id_combo',
    emptyText: 'PropertyModelId',
    haveReset: true,
    valueField: 'value',
    displayField: 'display',
    fieldLabel: 'propertyModelId',
    store: {
        xtype: 'store',
        data: [],
        fields: [
            'value', 'display'
        ],
        proxy: {
            type: 'memory'
        }
    },
    checkChangeBuffer: 1000,
    initComponent: function () {
        var me = this;
        me.oldData = {};
        me.callParent();
        me.on('change', function (field, newValue, oldValue) {
            if (newValue) {
                if (String(newValue).length >= 9) {
                    //存入cookie
                    var str = Ext.util.Cookies.get('propertyModelId');
                    var arr = (str ? Ext.JSON.decode(str) : []);
                    arr.indexOf(newValue) == -1 ? arr.push(newValue + '') : null;
                    Ext.util.Cookies.set('propertyModelId', Ext.JSON.encode(arr));

                    arr.map(function (item) {
                        arr.push({
                            value: item,
                            display: item
                        });
                    });
                    me.store.proxy.data = arr;
                    me.store.load();
                }
            }
        });

        me.on('afterrender', function () {
            var arr = [];
            var str = Ext.util.Cookies.get('propertyModelId');
            if (str) {
                arr = Ext.JSON.decode(str);
                var newArr = arr.map(function (item) {
                    return {
                        value: item,
                        display: item
                    };
                });
            }
            this.store.proxy.data = newArr;
            this.store.load();
        });

    }
})