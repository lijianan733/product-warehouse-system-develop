/**
* @Ext.ux.form.Validation
* @extends Ext.AbstractPlugin
*
* 支持后台验证,使用方法:  
* remoteValidator: { url: 'api/sm/LoginUser/validateRepetitionName', params: { loginName:'[modelName=LoginUser][name=LoginName]'}}
* url是此次验证的URL,params是后台函数的参数:键为参数名,值为参数对应的取值控件.
* 后台参数如果验证通过则要返回空字符串,验证不通过则返回错误信息.
*/
Ext.define('Ext.ux.form.Validation', {
    extend: 'Ext.AbstractPlugin'
    , alias: 'plugin.uxvalidation'
    , init: function (view) {
        Ext.override(view, {
            getErrors: function (value) {
                var me = this;
                errors = me.callParent(arguments);

                if (!me.disabled && me.remoteValidator && Ext.isEmpty(errors)) {
                    var params = {};
                    for (var i in me.remoteValidator.params) {
                        params[i] = me.up('form').down(me.remoteValidator.params[i]).getValue() || 'empty';
                    }
                    Ext.Ajax.request({
                        url: me.remoteValidator.url,
                        params: params,
                        method: 'GET',
                        scope: this,
                        callback: function (options, success, response) {
                            if (success) {
                                var ret = Ext.JSON.decode(response.responseText);
                                if (!ret.Success) {
                                    me.setActiveErrors([ret.data.message]);
                                    me.updateLayout();
                                }
                            }
                        }
                    });
                }
                return errors;
            }
        })
    }
});