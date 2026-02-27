/**
 * Created by nan on 2021/8/5
 * 底部的工具栏
 *
 */

Ext.define('Ext.ux.toolbar.Bottom', {
    extend: 'Ext.toolbar.Toolbar',
    alias: 'widget.bottomtoolbar',
    lastStepBtnCfg: null,
    saveBtnCfg: null,
    nextStepBtnCfg: null,
    cancelBtnCfg: null,
    initComponent: function () {
        var me = this;
        me.items = [
            Ext.Object.merge({
                xtype: 'button',
                text: i18n.getKey('lastStep'),
                iconCls: 'icon_previous_step',
                hidden: true,
                itemId: 'lastBtn',
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    win.close()
                }
            }, me.lastStepBtnCfg),
            '->',
            Ext.Object.merge({
                xtype: 'button',
                text: i18n.getKey('下一步'),
                iconCls: 'icon_next_step',
                itemId: 'nextBtn',
                hidden: true,
                handler: function (btn) {
                }
            }, me.nextStepBtnCfg),
            Ext.Object.merge({
                xtype: 'button',
                text: i18n.getKey('确认'),
                itemId: 'saveBtn',
                iconCls: 'icon_agree',
                width: 80,
                handler: function (btn) {
                }
            }, me.saveBtnCfg),
            Ext.Object.merge({
                xtype: 'button',
                text: i18n.getKey('取消'),
                iconCls: 'icon_cancel',
                width: 80,
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    win.close()
                }
            }, me.cancelBtnCfg),

        ];
        me.callParent();
    }
})