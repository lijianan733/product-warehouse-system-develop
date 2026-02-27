/**
 * Created by nan on 2020/12/29
 * 缩放， * 拖拽查看图片
 *
 */
Ext.define('Ext.ux.window.CheckImageWindow', {
    extend: 'Ext.window.Window',
    modal: true,
    alias: 'widget.imagewindow',
    maximizable: true,
    constrain: true,
    width: 1000,
    height: 800,
    layout: {
        type: 'table',
        columns: 1,
        tableAttrs: {
            style: {
                width: '100%',
                height: '100%'
            }
        }
    },
    bodyStyle: {
        backgroundColor: 'silver',
        'height': '100 %',
        'width': 'auto',
        verticalAlign: 'middle !important',
        textAlign: 'center'
    },
    config: {
        scale: 1,//缩放比例
        left: 0,
        top: 0,
        currentX: 0,
        currentY: 0,
        flag: false
    },
    bbar: [
        {
            flex: 1,
            xtype: 'slider',
            itemId: 'slider',
            value: 1,
            clickToChange: true,
            vertical: false,
            minValue: 0.2,
            maxValue: 5,
            increment: 0.1,
            decimalPrecision: 1,
            listeners: {
                el: {
                    mousewheel: function () {
                        
                    }
                },
                change: function (slider, value, oldValue) {
                    
                    var win = slider.ownerCt.ownerCt;
                    var imgContainer = win.items.items[0];
                    var imgDom = imgContainer.el.dom;
                    imgDom.style.transform = "scale(" + value + ")"
                    win.scale = value;
                }
            }
        }
    ],
    src: null,
    /**
     * 设置图片
     * @param src
     */
    setSrc: function (src) {
        var me = this;
        var imageComponent = me.items.items[0];
        imageComponent.setSrc(src);
    },
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'image',
                style: {
                    position: 'absolute',
                    'cursor': 'move',
                },
                src: me.src || null,
                listeners: {
                    el: {
                        mousewheel: function (event) {
                            
                            me.scaleImg(event, me);
                        },
                        load: function (el, imageDom, event) {
                            //初始化图片位置信息
                            var width = me.body.lastBox.width;
                            var height = me.body.lastBox.height;
                            imageDom.style.top = (height - imageDom.height) / 2 + 'px';
                            imageDom.style.left = (width - imageDom.width) / 2 + 'px';
                            me.config.left = imageDom.style.left;
                            me.config.top = imageDom.style.top;
                            
                        }
                    },
                    afterrender: function () {
                        var imgComponent = this;
                        me.startDrag(imgComponent.el.dom, imgComponent.el.dom, me.config);
                    }
                }
            }
        ];
        me.callParent();
    },
    /**
     *图片缩放
     * @param o
     * @returns {boolean}
     */
    scaleImg: function (event, imgWindow) {
        var imgDom = imgWindow.items.items[0].el.dom;
        imgWindow.scale += event.browserEvent.wheelDelta / 1200;
        if (imgWindow.scale >= 0.2 && imgWindow.scale < 5) {
            imgDom.style.transform = "scale(" + imgWindow.scale + ")";
        } else if (imgWindow.scale >= 5) {
            imgWindow.scale = 5;
            imgDom.style.transform = "scale(" + imgWindow.scale + ")";
        } else {
            imgWindow.scale = 0.2;
            imgDom.style.transform = "scale(" + imgWindow.scale + ")";
        }
        var slider = imgWindow.getDockedItems('toolbar[dock="bottom"]')[0].getComponent('slider');
        slider.thumbs[0].value = imgWindow.scale;
        var position = slider.calculateThumbPosition(imgWindow.scale)
        slider.thumbs[0].move(position, true);
    },
    /**
     * 添加拖拽处理
     * @param bar
     * @param target
     * @param callback
     */
    startDrag: function (bar, target, params, callback) {
        /**
         * 获取指定对象的css属性值
         * @param o
         * @param key
         * @returns {*|string}
         */
        var getCss = function (o, key) {
            return o.currentStyle ? o.currentStyle[key] : document.defaultView.getComputedStyle(o, false)[key];
        };
        if (getCss(target, "left") !== "auto") {
            params.left = getCss(target, "left");
        }
        if (getCss(target, "top") !== "auto") {
            params.top = getCss(target, "top");
        }
        bar.onmousedown = function (event) {
            params.flag = true;
            if (!event) {
                event = window.event;
                bar.onselectstart = function () {
                    return false;
                }
            }
            var e = event;
            params.currentX = e.clientX;
            params.currentY = e.clientY;
            console.log('down   top:' + params.currentX + '  left:' + params.currentY);
        };
        document.onmouseup = function () {
            params.flag = false;
            if (getCss(target, "left") !== "auto") {
                params.left = getCss(target, "left");
            }
            if (getCss(target, "top") !== "auto") {
                params.top = getCss(target, "top");
            }
            console.log('top:' + params.top + '  left:' + params.left);
        };
        document.onmousemove = function (event) {
            var e = event ? event : window.event;
            if (params.flag) {
                var nowX = e.clientX, nowY = e.clientY;
                var disX = nowX - params.currentX, disY = nowY - params.currentY;
                target.style.left = parseInt(params.left) + disX + "px";
                target.style.top = parseInt(params.top) + disY + "px";
                if (typeof callback == "function") {
                    callback((parseInt(params.left) || 0) + disX, (parseInt(params.top) || 0) + disY);
                }
                if (event.preventDefault) {
                    event.preventDefault();
                }
                return false;
            }
        }
    },
})
