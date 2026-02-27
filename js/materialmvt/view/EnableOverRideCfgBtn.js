/**
 * 覆写配置是否启用的管理按钮
 * @author nan
 * @date 2025/7/18
 * @description TODO
 */

Ext.define('CGP.materialmvt.view.EnableOverRideCfgBtn', {
    extend: 'Ext.ux.form.field.ToggleButton',
    alias: 'widget.enable_override_cfg_btn',
    text: '<font color="green">覆写配置是否启用</font>',
    width: 150,
    clickFun: function (comp) {
        var me = this;
        comp.setValueAndImage();
        console.log(me.value)
        if (me.value == true) {
            me.setText('<font color="green">该覆写配置已启用</font>');

        } else {
            me.setText('<font color="red">该覆写配置已禁用</font>');
        }

    },
    initComponent: function () {
        var me = this;
        me.hidden = JSGetQueryString('override') == 'false';
        me.callParent();
        me.on('afterrender', function () {
            var me = this;
            me.setWidth(150);
            me.clickFun(me);
            me.clickFun(me);
            console.log('xxxxxxxxxxxx');
        });
    }
});