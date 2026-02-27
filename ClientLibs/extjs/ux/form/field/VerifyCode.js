/**
* 目前项目用到的验证码控件,依赖//GetVerifyCode.aspx 提供图片
*@class Ext.ux.form.field.VerifyCode
*@extend {Ext.Component}
*@author oupy 整理 2012.9.18
*/
Ext.define('Ext.ux.form.field.VerifyCode', {

    extend: 'Ext.form.field.Base'

    , alias: 'widget.uxverifycode'

    , fieldSubTpl: [
        '<input id="{id}" style="width:60%;height:23px;" type="{type}" ',
        '<tpl if="name">name="{name}" </tpl>',
        '<tpl if="size">size="{size}" </tpl>',
        '<tpl if="tabIdx">tabIndex="{tabIdx}" </tpl>',
        'class="{fieldCls}  {typeCls}" autocomplete="off" /> <img height="22px" id="VerifyCodeImg" style="float: right;width:35%;cursor:pointer;" src={src} />',
        {
            compiled: true,
            disableFormats: true
        }
    ]
    //@private
    , getSubTplData: function () {
        var me = this,
            type = me.inputType,
            src = me.src,
            inputId = me.getInputId();

        return Ext.applyIf(me.subTplData, {
            id: inputId,
            name: me.name || inputId,
            type: type,
            size: me.size || 20,
            cls: me.cls,
            src: src,
            fieldCls: me.fieldCls,
            tabIdx: me.tabIndex,
            typeCls: Ext.baseCSSPrefix + 'form-' + (type === 'password' ? 'text' : type)
        });
    },
    //@private
    isValid: function () {
        var me = this;
        return me.disabled || me.hidden || me.isVerify || me.validateValue(me.processRawValue(me.getRawValue()));
    },
    //@private
    getErrors: function (value) {
        var me = this,
            errors = me.callParent(arguments),
            validator = me.validator,
            emptyText = me.emptyText,
            allowBlank = me.allowBlank,
            vtype = me.vtype,
            vtypes = Ext.form.field.VTypes,
            regex = me.regex,
            format = Ext.String.format,
            msg;

        value = value || me.processRawValue(me.getRawValue());

        if (Ext.isFunction(validator)) {
            msg = validator.call(me, value);
            if (msg !== true) {
                errors.push(msg);
            }
        }

        if (value.length < 1 || value === emptyText) {
            if (!allowBlank) {
                errors.push(me.blankText);
            }

            return errors;
        }

        if (value.length < me.minLength) {
            errors.push(format(me.minLengthText, me.minLength));
        }

        if (value.length > me.maxLength) {
            errors.push(format(me.maxLengthText, me.maxLength));
        }

        if (vtype) {
            if (!vtypes[vtype](value, me)) {
                errors.push(me.vtypeText || vtypes[vtype + 'Text']);
            }
        }
        //vExp


        if (regex && !regex.test(value)) {
            errors.push(me.regexText || me.invalidText);
        }

        return errors;
    },
    /**
    * 刷新验证码
    * @method reloadCode
    */
    reloadCode: function () {
        var img = document.getElementById('VerifyCodeImg');
        img.setAttribute("src", "");
        var _date = new Date();
        var _tempTime = _date.getFullYear() + _date.getMonth() + _date.getDay() + _date.toLocaleTimeString().replace(/:/g, "") + _date.getSeconds();
        var src = this.src + "?_tempTime=" + _tempTime;
        img.setAttribute("src", src);
    },
    //@private
    afterRender: function () {
        var img = document.getElementById('VerifyCodeImg');
        var me = this;
        img.onclick = function () { me.reloadCode(); };
    }
})