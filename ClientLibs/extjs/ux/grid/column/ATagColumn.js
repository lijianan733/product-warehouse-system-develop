/**
 * @Description:a标签元素的跳转列
 * @author nan
 * @date 2022/3/23
 */
Ext.define('Ext.ux.grid.column.ATagColumn', {
    extend: 'Skirtle.grid.column.Component',
    alias: 'widget.atagcolumn',
    getDisplayName: null,//自定义显示的内容的方法
    JSOpenCfg: null,
    dataQTip: null,//提示文本内容
    clickHandler: null,
    initComponent: function () {
        var me = this;
        me.renderer = function (value, metadata, record, rowIndex, colIndex, store, view) {
            if (!Ext.isEmpty(value)) {
                metadata.tdAttr = 'data-qtip="' + (me.dataQTip || me.text) + '"';
                var args = arguments;
                return {
                    xtype: 'displayfield',
                    value: (me.getDisplayName ? me.getDisplayName(...args) : '<a href="#" style="color: blue">' + value) + '</a>',
                    listeners: {
                        render: function (display) {
                            var aTagArr = display.el.dom.getElementsByTagName('a'); //获取到该html元素下的a元素
                            for (let i = 0; i < aTagArr.length; i++) {
                                var item = aTagArr[i];
                                var ela = Ext.fly(item); //获取到a元素的element封装对象
                                if (ela) {
                                    ela.on("click", function (event) {
                                        var newArr = [...args];
                                        //把渲染元素也作为参数
                                        newArr.push(ela);
                                        event.stopEvent();
                                        //参数(value, metadata, record, rowIndex, colIndex, store, view, ela)
                                        me.clickHandler ? me.clickHandler(...newArr) : JSOpen(me.JSOpenCfg);
                                    });
                                }

                            }
                        }
                    }
                };
            }
        }
        me.callParent(arguments);
    }
})
