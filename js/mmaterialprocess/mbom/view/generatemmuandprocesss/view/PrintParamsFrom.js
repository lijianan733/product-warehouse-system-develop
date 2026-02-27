/**
 * Created by nan on 2019/5/25.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.generatemmuandprocesss.view.PrintParamsFrom', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    itemId: 'printParamsFrom',
    isValid: function () {
        this.msgPanel.hide();
        var errors = {};
        var isValid = true;
        this.items.items.forEach(function (f) {
            if (!f.isValid()) {
                isValid = false;
                if (Ext.isObject(f.getErrors())) {
                    Ext.Object.merge(errors, f.getErrors());
                } else {
                    errors[f.getFieldLabel()] = f.getErrors();
                }
            }
        });
        isValid ? null : this.showErrors(errors);
        return isValid;
    },
    getValue: function () {
        var me = this;
        return me.getValues();
    },
    initComponent: function () {
        var me = this;
        me.title = i18n.getKey('排版参数');
        Ext.apply(Ext.form.VTypes, {
            isJson: function (value) {//验证JSON
                try {
                    var json = JSON.parse(value);
                    if (Object.prototype.toString.call(json) == '[object Object]') {
                        return true;
                    } else {
                        return false;
                    }
                } catch (e) {
                    return false;
                }
            },
            isJsonText: 'JSON格式错误'
        });
        me.items = [
            {
                padding: '10 10 5 10',
                xtype: 'textarea',
                vtype: 'isJson',
                fieldLabel: i18n.getKey('打印参数'),
                labelWidth: 100,
                width: 1000,
                height: 700,
                name: 'printing',
                allowBlank: false,
                autoScroll: true
            }
        ];
        me.callParent();
    }
})
