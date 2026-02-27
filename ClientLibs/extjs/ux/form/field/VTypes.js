Ext.apply(Ext.form.field.VTypes, {
    /**
    * 后台验证,使用方法:  
    *   vtypes:[{vtype: 'remote', param: { url: 'api/sm/LoginUser/validateRepetitionName', params: 
    *   { loginName:'[_className=LoginUser][name=LoginName]'}}]
    * 其中vtype配置为remote就是要使用后台验证,param 配置项是后台验证用到的参数,url
    * 是此次验证的URL,params是后台函数的参数:键为参数名,值为参数对应的取值控件.
    * 后台参数如果验证通过则要返回空字符串,验证不通过则返回错误信息.
    * @method remote
    * @param {String} val 字段值
    * @param {Object} field 字段控件 
    * @param {Object} param 参数 
    */
    remote: function (val, field, param) {
        field.validateCount += 1;
        var remoteParam = param,
            params = {};
        for (var i in remoteParam.params) {
            params[i] = field.up('form').down(remoteParam.params[i]).getValue() || 'empty';
        }
        Ext.Ajax.request({
            url: remoteParam.url,
            params: params,
            method: 'GET',
            scope: this,
            callback: function (options, success, response) {
                if (success) {
                    var ret = Ext.JSON.decode(response.responseText).data;
                    if (!ret.Success) {
                        field.setActiveErrors(field, [ret.message]);
                    }
                }
            }
        });
        return true;
    },

    /**
    * 验证前后两次密码输入要一致的vtype,使用方法: 在两个控件上分别配置为 
    * @method fitPassword
    * @param {String} v字段值
    * @param {Object} field字段控件 
    */
    fitPassword: function (v, field, param) {
        var source = v, target = param,
        target = field.up('form').down(target);
        return v == target.getValue();
    },
    fitPasswordText: '两次输入的密码不一致!',
    emailText: 'email格式不正确!',

    /**
    * 验证两个控件的值要么一起为空,要么一起不为空. 
    * @param {String} v字段值
    * @param {Object} field字段控件 
    */
    syncValue: function (v, field, param) {
        var target = field.up('form').down(param);
        this.syncValueText = Ext.String.format('{0}和{1} 的值要么同时为空,要么同时不为空!', field.getFieldLabel(), target.getFieldLabel());
        return (Ext.isEmpty(target.getValue()) && Ext.isEmpty(v)) || (!Ext.isEmpty(target.getValue()) && !Ext.isEmpty(v));
    }
    , number: function (value, field) {
        var numberTest = /^\d*$/;
        return numberTest.test(value);
    }
    , numberText: "包含非数字！"
    , twiceInput: function (value, field) {
        var targetValue = field.up("form").down("#" + field.target).getValue();
        return value == targetValue;
    }
    , twiceInputText: "两次输入不一致！"
});