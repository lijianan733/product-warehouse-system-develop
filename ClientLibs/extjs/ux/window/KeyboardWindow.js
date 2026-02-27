/**
 *可以响应键盘的enter事件
 */
Ext.define('Ext.ux.window.KeyboardWindow', {
    extend: 'Ext.window.Window',
    alias: 'widget.keyboardwindow',
    mixins: ['Ext.ux.util.ResourceInit'],

    constructor: function () {
        var me = this;

        me.addEvents(['enterclick']);

    },

    initComponent: function () {

        var me = this;


        me.bbar = [{
            xtype: 'button',
            text: i18n.getKey('ok')
        }]
    }

})