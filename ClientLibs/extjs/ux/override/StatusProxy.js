/**
 * @Description: 处理多个拖拽插件配置在同一个组件上时候显示错误
 * @author nan
 * @date 2024/3/29
 */
Ext.define('Ext.ux.override.StatusProxy', {
    override: 'Ext.dd.StatusProxy',
    renderTpl: [
        '<div class="' + Ext.baseCSSPrefix + 'dd-drop-icon"></div>' +
        '<div id="{id}-ghost" {[console.log(values)]} class="' + Ext.baseCSSPrefix + 'dd-drag-ghost"></div>'
    ],
    constructor: function (config) {
        var me = this;
        var id = Ext.id();
        console.log(id);
        config = config || {};
        config.id = id;
        Ext.apply(me, {
            hideMode: 'visibility',
            hidden: true,
            floating: true,
            id: id,//由于要在同一个组件上配置多个拖拽插件，导致id重复
            cls: Ext.baseCSSPrefix + 'dd-drag-proxy ' + this.dropNotAllowed,
            shadow: config.shadow || false,
            renderTo: Ext.getDetachedBody()
        });
        me.callParent(arguments);
        this.dropStatus = this.dropNotAllowed;
    }
});